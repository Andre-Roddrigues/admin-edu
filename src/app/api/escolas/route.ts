import { NextResponse } from "next/server";

import { apiRoutes } from "@/config/routes";
import { apiFetch } from "@/lib/auth/api";
import { reply, semSessao, token } from "@/lib/auth/proxy";

export async function POST(request: Request) {
  const t = token();
  if (!t) return semSessao();
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ message: "Pedido inválido." }, { status: 400 });
  return reply(await apiFetch(apiRoutes.tenants, { method: "POST", form, token: t, timeout: 60000 }));
}
