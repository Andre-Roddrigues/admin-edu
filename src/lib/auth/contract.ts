/**
 * ÚNICO ficheiro que conhece o formato dos pedidos e respostas da API.
 * Se a API usar outros nomes de campos, ajuste só aqui.
 */
export type SessionUser = { name: string; email: string; role?: string };

export type LoginInput = { email: string; password: string };
export type RegisterInput = LoginInput & { name: string; role: string };

export const loginBody = ({ email, password }: LoginInput) => ({ email, password });

export const registerBody = ({ name, email, password, role }: RegisterInput) => ({
  name,
  email,
  password,
  role,
});

type Json = Record<string, unknown>;

const obj = (v: unknown): Json =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Json) : {};

const str = (...values: unknown[]) =>
  values.find((v): v is string => typeof v === "string" && v.trim() !== "");

export function decodeJwt(token: string): Json {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(part), (c) => c.charCodeAt(0));
    return obj(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return {};
  }
}

/** Aceita os formatos mais comuns: { accessToken, user } ou { data: {...} }. */
export function parseLogin(payload: unknown, email: string) {
  const root = obj(payload);
  const data = root.data ? obj(root.data) : root;
  const tokens = obj(data.tokens);

  const token = str(
    data.accessToken,
    data.access_token,
    data.token,
    tokens.accessToken,
    tokens.access_token,
  );
  if (!token) return null;

  const claims = decodeJwt(token);
  const raw = obj(data.user ?? data.admin ?? data.profile);
  const fullName = [raw.firstName, raw.lastName].filter(Boolean).join(" ");
  const role = obj(raw.role);

  const user: SessionUser = {
    name: str(raw.name, raw.nome, raw.fullName, fullName, claims.name) ?? email,
    email: str(raw.email, claims.email) ?? email,
    role: str(raw.role, role.name, raw.userType, raw.type, claims.role),
  };
  return { token, user };
}

export function errorMessage(payload: unknown, status: number) {
  const root = obj(payload);
  const message = Array.isArray(root.message) ? root.message.join(". ") : root.message;
  const found = str(message, obj(root.error).message, root.detail, root.error);
  if (found) return found;
  if (status === 401) return "Email ou senha incorrectos.";
  if (status === 413) return "O ficheiro é demasiado grande.";
  if (status === 404) return "Não encontrado.";
  if (status === 403) return "Não tem permissão para esta operação.";
  return `A API respondeu com o erro ${status}.`;
}
