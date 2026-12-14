export const TOKEN_COOKIE = "eduadmin_token";
export const USER_COOKIE = "eduadmin_user";

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
