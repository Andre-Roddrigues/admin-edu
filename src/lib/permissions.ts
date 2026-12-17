/**
 * Só esconde botões. Quem decide é sempre a API (devolve 403).
 * Se o papel for desconhecido, mostramos tudo e deixamos a API responder.
 */
export const isAdmin = (role?: string) => !role || role === "SUPER_ADMIN" || role === "ADMIN";
export const isSuperAdmin = (role?: string) => !role || role === "SUPER_ADMIN";
