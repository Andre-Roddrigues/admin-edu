import { NextResponse } from "next/server";

import { registerRoles } from "@/config/roles";
import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { errorMessage, registerBody } from "@/lib/auth/contract";
import { getToken } from "@/lib/auth/session";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const validRole = registerRoles.some((r) => r.value === input?.role);

  if (!input?.name || !input?.email || !input?.password || !validRole) {
    return NextResponse.json({ message: "Preencha todos os campos." }, { status: 400 });
  }

  // Se houver sessão, o token segue junto (caso a API exija um administrador).
  const res = await callApi(apiRoutes.auth.register, registerBody(input), getToken());
  if (!res.ok) {
    return NextResponse.json(
      { message: errorMessage(res.data, res.status) },
      { status: res.status },
    );
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
