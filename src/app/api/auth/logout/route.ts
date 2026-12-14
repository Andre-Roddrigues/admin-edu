import { NextResponse } from "next/server";

import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { TOKEN_COOKIE, USER_COOKIE } from "@/lib/auth/cookies";
import { getToken } from "@/lib/auth/session";

export async function POST() {
  const token = getToken();
  // A sessão local termina sempre, mesmo que a API falhe.
  if (token) await callApi(apiRoutes.auth.logout, undefined, token);

  const response = NextResponse.json({ ok: true });
  response.cookies.delete(TOKEN_COOKIE);
  response.cookies.delete(USER_COOKIE);
  return response;
}
