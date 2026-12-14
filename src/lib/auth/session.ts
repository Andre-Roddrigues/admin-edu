import { cookies } from "next/headers";

import type { SessionUser } from "./contract";
import { TOKEN_COOKIE, USER_COOKIE } from "./cookies";

export function getToken() {
  return cookies().get(TOKEN_COOKIE)?.value;
}

/** Só para mostrar na interface. As permissões são sempre validadas pela API. */
export function getSessionUser(): SessionUser | null {
  const value = cookies().get(USER_COOKIE)?.value;
  if (!value || !getToken()) return null;
  try {
    return JSON.parse(value) as SessionUser;
  } catch {
    return null;
  }
}
