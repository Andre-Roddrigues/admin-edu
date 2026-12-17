import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { reply, semSessao, token } from "@/lib/auth/proxy";

export async function PATCH(_: Request, { params }: { params: { id: string } }) {
  const t = token();
  if (!t) return semSessao();
  const path = `${apiRoutes.planos}/${encodeURIComponent(params.id)}/restaurar`;
  return reply(await callApi(path, undefined, t, "PATCH"));
}
