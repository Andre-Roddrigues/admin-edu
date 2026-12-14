import { NextResponse } from "next/server";

import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { decodeJwt, errorMessage, loginBody, parseLogin } from "@/lib/auth/contract";
import { cookieOptions, TOKEN_COOKIE, USER_COOKIE } from "@/lib/auth/cookies";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (!input?.email || !input?.password) {
    return NextResponse.json({ message: "Indique o email e a senha." }, { status: 400 });
  }

  const res = await callApi(apiRoutes.auth.login, loginBody(input));
  if (!res.ok) {
    return NextResponse.json(
      { message: errorMessage(res.data, res.status) },
      { status: res.status },
    );
  }

  const session = parseLogin(res.data, input.email);
  if (!session) {
    return NextResponse.json(
      { message: "A API não devolveu um token. Ajuste src/lib/auth/contract.ts." },
      { status: 502 },
    );
  }

  const { exp } = decodeJwt(session.token);
  const maxAge =
    typeof exp === "number" ? Math.max(0, exp - Math.floor(Date.now() / 1000)) : 60 * 60 * 8;

  const response = NextResponse.json({ user: session.user });
  response.cookies.set(TOKEN_COOKIE, session.token, { ...cookieOptions, maxAge });
  response.cookies.set(USER_COOKIE, JSON.stringify(session.user), { ...cookieOptions, maxAge });
  return response;
}
