import { apiRoutes } from "@/config/routes";
import { apiFetch } from "@/lib/auth/api";
import { reply, semSessao, token } from "@/lib/auth/proxy";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const t = token();
  if (!t) return semSessao();
  const json = await request.json().catch(() => ({}));
  const path = `${apiRoutes.tenants}/${encodeURIComponent(params.id)}/estado`;
  return reply(await apiFetch(path, { method: "PATCH", json, token: t }));
}
