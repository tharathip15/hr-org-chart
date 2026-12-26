import {createNativePfigSso} from './native.mjs';
export const {sso,prepare:prepareCompanySession}=createNativePfigSso({"id":"hr-organization","origin":"https://hr-org-chart-two.vercel.app","adminRole":"PFIG.HR.Admin"});
export {companySession} from './native.mjs';
