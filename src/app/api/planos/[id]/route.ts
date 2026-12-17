import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { reply, semSessao, token } from "@/lib/auth/proxy";

type Ctx = { params: { id: string } };
const path = (id: string) => `${apiRoutes.planos}/${encodeURIComponent(id)}`;

export async function PATCH(request: Request, { params }: Ctx) {
  const t = token();
  if (!t) return semSessao();
  const input = await request.json().catch(() => ({}));
  return reply(await callApi(path(params.id), input, t, "PATCH"));
}

export async function DELETE(_: Request, { params }: Ctx) {
  const t = token();
  if (!t) return semSessao();
  return reply(await callApi(path(params.id), undefined, t, "DELETE"));
}
