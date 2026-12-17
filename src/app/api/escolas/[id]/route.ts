import { NextResponse } from "next/server";

import { apiRoutes } from "@/config/routes";
import { apiFetch } from "@/lib/auth/api";
import { reply, semSessao, token } from "@/lib/auth/proxy";

type Ctx = { params: { id: string } };
const path = (id: string) => `${apiRoutes.tenants}/${encodeURIComponent(id)}`;

export async function PATCH(request: Request, { params }: Ctx) {
  const t = token();
  if (!t) return semSessao();
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ message: "Pedido inválido." }, { status: 400 });
  return reply(await apiFetch(path(params.id), { method: "PATCH", form, token: t, timeout: 60000 }));
}

export async function DELETE(request: Request, { params }: Ctx) {
  const t = token();
  if (!t) return semSessao();
  const json = await request.json().catch(() => undefined);
  return reply(await apiFetch(path(params.id), { method: "DELETE", json, token: t }));
}
