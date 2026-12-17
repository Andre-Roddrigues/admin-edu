import "server-only";
import { NextResponse } from "next/server";

import { errorMessage } from "./contract";
import { getToken } from "./session";

type ApiResult = { ok: boolean; status: number; data: unknown };

/** Devolve ao browser a resposta da API, ou { message } em caso de erro. */
export function reply(res: ApiResult) {
  return res.ok
    ? NextResponse.json(res.data, { status: res.status })
    : NextResponse.json({ message: errorMessage(res.data, res.status) }, { status: res.status });
}

export const semSessao = () =>
  NextResponse.json({ message: "A sessão expirou. Entre novamente." }, { status: 401 });

export const token = getToken;
