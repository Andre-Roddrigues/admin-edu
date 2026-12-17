import { NextResponse } from "next/server";

import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { reply, semSessao, token } from "@/lib/auth/proxy";

export async function POST(request: Request) {
  const t = token();
  if (!t) return semSessao();

  const input = await request.json().catch(() => null);
  if (!input?.codigo || !input?.nome) {
    return NextResponse.json({ message: "Indique o código e o nome." }, { status: 400 });
  }
  return reply(await callApi(apiRoutes.planos, input, t));
}
