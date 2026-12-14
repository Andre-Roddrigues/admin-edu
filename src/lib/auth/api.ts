import "server-only";

const API_URL = (process.env.API_URL ?? "https://api.unitec.co.mz").replace(/\/$/, "");

export async function callApi(
  path: string,
  body?: unknown,
  token?: string,
  method: "GET" | "POST" = "POST",
) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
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
