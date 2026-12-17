import "server-only";

const API_URL = (process.env.API_URL ?? "https://api.unitec.co.mz").replace(/\/$/, "");

/** URL absoluto de um ficheiro da API (ex.: o logótipo de uma escola). */
export const apiFileUrl = (path?: string | null) => (path ? `${API_URL}${path}` : undefined);

type Options = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  json?: unknown;
  form?: FormData;
  token?: string;
  timeout?: number;
};

export async function apiFetch(path: string, o: Options = {}) {
  const { method = "GET", json, form, token, timeout = 15000 } = o;
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: form ?? (json !== undefined ? JSON.stringify(json) : undefined),
      cache: "no-store",
      signal: AbortSignal.timeout(timeout),
    });
    const data: unknown = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch {
    return {
      ok: false,
      status: 502,
      data: { message: "Não foi possível contactar a API. Tente novamente." },
    };
  }
}

/** Atalho usado pelo login/registo/planos. */
export function callApi(
  path: string,
  body?: unknown,
  token?: string,
  method: "GET" | "POST" | "PATCH" | "DELETE" = "POST",
) {
  return apiFetch(path, { method, json: body ?? undefined, token });
}
