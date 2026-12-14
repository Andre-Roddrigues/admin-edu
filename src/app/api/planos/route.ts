import { NextResponse } from "next/server";

import { apiRoutes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { errorMessage } from "@/lib/auth/contract";
import { getToken } from "@/lib/auth/session";

export async function POST(request: Request) {
  const token = getToken();
  if (!token) {
    return NextResponse.json({ message: "A sessão expirou. Entre novamente." }, { status: 401 });
  }

  const input = await request.json().catch(() => null);
  if (!input?.codigo || !input?.nome) {
    return NextResponse.json({ message: "Indique o código e o nome." }, { status: 400 });
  }

  const res = await callApi(apiRoutes.planos, input, token);
  if (!res.ok) {
    return NextResponse.json(
      { message: errorMessage(res.data, res.status) },
      { status: res.status },
    );
  }
  return NextResponse.json(res.data, { status: 201 });
}
