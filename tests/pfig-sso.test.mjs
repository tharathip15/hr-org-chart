import test,{after} from 'node:test';
import {randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
import {createNativePfigSso} from '../server/pfig-sso/native.mjs';
import {getSession,requireEditorWithCsrf} from '../api/_helpers/session.js';
const previousFetch=globalThis.fetch,previous=Object.fromEntries(['PFIG_SSO_ENABLED','PFIG_SSO_CLIENT_SECRET','SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY'].map(key=>[key,process.env[key]]));
const secret='synthetic-secret-'.repeat(4),origin='https://hr-org-chart-two.vercel.app';let role='user',active=true;
let platformAdmin;
const identity=()=>({pfigUserId:'10000000-0000-4000-8000-000000000001',organizationId:'10000000-0000-4000-8000-000000000002',username:'qa.employee',name:'Synthetic employee',email:'',module:'hr',moduleRole:role,platformAdmin});
const transport=async(url,options)=>{assert.match(String(url),/^https:\/\/pfig-portal\.vercel\.app\/api\/platform\/sso\//);assert(options.headers.Authorization.startsWith('Basic '));return new Response(JSON.stringify(!active?{error:'revoked'}:url.endsWith('/token')?{identity:identity(),access_token:randomBytes(32).toString('base64url'),expires_at:new Date(Date.now()+3600000).toISOString(),remembered:false}:{active:true,identity:identity()}),{status:active?200:401});};
globalThis.fetch=transport;process.env.PFIG_SSO_ENABLED='1';process.env.PFIG_SSO_CLIENT_SECRET=secret;
process.env.SUPABASE_URL='https://supabase.example.test';process.env.SUPABASE_SERVICE_ROLE_KEY='synthetic-only-key';
const response=()=>({statusCode:200,headers:{},setHeader(key,value){this.headers[key.toLowerCase()]=value;},status(code){this.statusCode=code;return this;},json(value){this.value=value;},end(value){this.value=value;}});
async function fixture(viewOnly=false){
 const native=createNativePfigSso({id:'hr-organization',origin,adminRole:'PFIG.HR.Admin',env:{PFIG_SSO_ENABLED:'1',PFIG_SSO_CLIENT_SECRET:secret},transport});
 const start=response();await native.sso.handle({url:'/api/pfig-sso'+(viewOnly?'?action=start_hr_view':''),method:'GET',headers:{}},start);const flow=start.headers['set-cookie'].split(';')[0],state=new URL(start.headers.location).searchParams.get('state');
 const callback=response();await native.sso.handle({url:'/api/pfig-sso?action=callback&state='+state+'&code='+'c'.repeat(43),method:'GET',headers:{cookie:flow}},callback);assert.equal(callback.statusCode,303);const cookie=callback.headers['set-cookie'][1].split(';')[0];
 assert.equal(callback.headers.location,origin+(viewOnly?'/?view=hr':'/'));
 const headers={cookie,...(viewOnly?{'x-pfig-org-chart-view':'hr'}:{})};
 const meta=await native.sso.read({method:'GET',headers});
 return {native,request:()=>({url:'/api/example',method:'PUT',headers:{...headers,origin,'x-csrf-token':meta.csrfToken}})};
}
after(()=>{globalThis.fetch=previousFetch;for(const [key,value]of Object.entries(previous)){if(value===undefined)delete process.env[key];else process.env[key]=value;}});
test('PFIG employee cookies are recognised by every native editor endpoint and cannot perform writes',async()=>{
 role='user';active=true;const {request}=await fixture();
 for(const [name,method]of [['annotations','PUT'],['preferences','PUT'],['positions','PUT'],['history','POST'],['sync-microsoft','POST'],['upload','POST']]){
  const {default:handler}=await import('../api/'+name+'.js');const req=request();req.url='/api/'+name;req.method=method;const res=response();await handler(req,res);assert.equal(res.statusCode,403,name);
 }
});
test('the explicit module admin role unlocks native editor authorisation, with the same PFIG CSRF token',async()=>{
 role='admin';active=true;const {native,request}=await fixture(),req=request(),res=response();assert.equal(await native.prepare(req,res),true);assert.equal(getSession(req).canEdit,true);assert.equal(requireEditorWithCsrf(req,res).pfigUserId,identity().pfigUserId);
});
test('launching from PFIG HR gives even chart admins a read-only session independent of the editor session',async()=>{
 role='admin';active=true;
 const viewer=await fixture(true),editor=await fixture();
 const viewerRequest=viewer.request(),editorRequest=editor.request();
 const cookies=viewerRequest.headers.cookie+'; '+editorRequest.headers.cookie;
 viewerRequest.headers.cookie=cookies;viewerRequest.url='/api/session';viewerRequest.method='GET';
 const {default:sessionHandler}=await import('../api/session.js'),session=response();
 await sessionHandler(viewerRequest,session);
 assert.equal(session.value.identity.canEdit,false);
 assert.equal(session.value.identity.readOnly,true);
 assert.equal(session.value.identity.canStartEditorSignIn,true);
 assert.deepEqual(session.value.identity.roles,[]);
 for(const [name,method]of [['employees','PUT'],['annotations','PUT'],['preferences','PUT'],['positions','PUT'],['history','POST'],['sync-microsoft','POST'],['upload','POST']]){
  const {default:handler}=await import('../api/'+name+'.js'),req=viewer.request(),res=response();
  req.url='/api/'+name;req.method=method;req.headers.cookie=cookies;
  await handler(req,res);assert.equal(res.statusCode,403,name);
 }
 const noViewer=response(),missingViewer={...viewerRequest,headers:{...viewerRequest.headers,cookie:editorRequest.headers.cookie}};
 await sessionHandler(missingViewer,noViewer);assert.equal(noViewer.statusCode,401);
 const viewerOnly=viewer.request(),normalSession=response();
 delete viewerOnly.headers['x-pfig-org-chart-view'];viewerOnly.url='/api/session';viewerOnly.method='GET';
 await sessionHandler(viewerOnly,normalSession);assert.equal(normalSession.statusCode,401);
 editorRequest.headers.cookie=cookies;
 const edit=response();assert.equal(await editor.native.prepare(editorRequest,edit),true);
 assert.equal(getSession(editorRequest).canEdit,true);
});
test('personnel viewer sign-in distinguishes module admins from employees',async()=>{
 const {default:sessionHandler}=await import('../api/session.js');
 role='user';active=true;
 const viewer=await fixture(true);
 const session=response();
 await sessionHandler({...viewer.request(),url:'/api/session',method:'GET'},session);
 assert.equal(session.statusCode,200);
 assert.equal(session.value.identity.canStartEditorSignIn,false);
 assert.equal(session.value.identity.canEdit,false);
 role='admin';
 const adminViewer=await fixture(true);
 const adminSession=response();
 await sessionHandler({...adminViewer.request(),url:'/api/session',method:'GET'},adminSession);
 assert.equal(adminSession.value.identity.canStartEditorSignIn,true);
 // Simulate access being revoked between opening the chart and signing in again.
 role='user';
 const newSession=await fixture();
 const req=newSession.request(),res=response();
 assert.equal(await newSession.native.prepare(req,res),true);
 assert.equal(getSession(req).canEdit,false);
 assert.equal(requireEditorWithCsrf(req,res),null);
 assert.equal(res.statusCode,403);
});
test('a platform admin can sign in from HR and edit only after a separate SSO login',async t=>{
 t.after(()=>{platformAdmin=undefined;});
 role='user';active=true;platformAdmin=true;
 const {default:sessionHandler}=await import('../api/session.js');
 const viewer=await fixture(true),session=response();
 await sessionHandler({...viewer.request(),url:'/api/session',method:'GET'},session);
 assert.equal(session.value.identity.canStartEditorSignIn,true);
 assert.equal(session.value.identity.canEdit,false);
 assert.deepEqual(session.value.identity.roles,[]);
 const viewRequest=viewer.request(),denied=response();
 assert.equal(await viewer.native.prepare(viewRequest,denied),true);
 assert.equal(requireEditorWithCsrf(viewRequest,denied),null);
 assert.equal(denied.statusCode,403);
 const editor=await fixture(),req=editor.request(),allowed=response();
 assert.equal(await editor.native.prepare(req,allowed),true);
 assert.deepEqual(requireEditorWithCsrf(req,allowed).roles,['PFIG.Portal.Admin']);
 const missing=editor.request(),bad=response();
 delete missing.headers['x-csrf-token'];
 assert.equal(await editor.native.prepare(missing,bad),false);
 assert.equal(bad.statusCode,403);
 for(const value of [false,undefined,'true',1]){
  platformAdmin=value;
  const changed=editor.request(),res=response();
  changed.headers['x-platform-admin']='true';
  assert.equal(await editor.native.prepare(changed,res),true);
  assert.equal(requireEditorWithCsrf(changed,res),null);
  assert.equal(res.statusCode,403);
 }
});
test('a revoked parent or a foreign Origin cannot use an old administrator cookie',async()=>{
 role='admin';active=true;const {native,request}=await fixture();active=false;const revoked=response();assert.equal(await native.prepare(request(),revoked),false);assert.equal(revoked.statusCode,401);
 active=true;const req=request();req.headers.origin='https://foreign.test';const denied=response();assert.equal(await native.prepare(req,denied),false);assert.equal(denied.statusCode,403);
});
