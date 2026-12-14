import { NextResponse, type NextRequest } from "next/server";

import { publicRoutes, routes } from "@/config/routes";
import { decodeJwt } from "@/lib/auth/contract";
import { TOKEN_COOKIE, USER_COOKIE } from "@/lib/auth/cookies";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  const exp = token ? decodeJwt(token).exp : undefined;
  const expired = typeof exp === "number" && exp * 1000 <= Date.now();
  const loggedIn = Boolean(token) && !expired;

  if (!loggedIn && !publicRoutes.includes(pathname)) {
    const response = NextResponse.redirect(new URL(routes.login, request.url));
    if (expired) {
      response.cookies.delete(TOKEN_COOKIE);
      response.cookies.delete(USER_COOKIE);
    }
    return response;
  }

  // /register continua acessível com sessão, para registar outras pessoas.
  if (loggedIn && pathname === routes.login) {
    return NextResponse.redirect(new URL(routes.dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
