import {
  expiredSessionCookie,
  requireCsrf,
  requireSession,
} from "./_helpers/session.js";

export default async function handler(request, response) {
  if(process.env.PFIG_SSO_ENABLED==='1'&&!await prepareCompanySession(request,response))return;
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    response.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const session = requireSession(request, response);
  if (!session || !requireCsrf(request, response, session)) return;

  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Set-Cookie", expiredSessionCookie());
  response.status(200).json({ ok: true });
}
import {prepareCompanySession} from '../server/pfig-sso/index.mjs';
