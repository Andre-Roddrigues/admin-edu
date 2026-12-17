import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/dashboard/page-header";
import { ErroApi } from "@/components/shared/erro-api";
import { TabelaHistorico, type ListaHistorico } from "@/components/shared/historico";
import { Paginacao } from "@/components/shared/paginacao";
import { Button } from "@/components/ui/button";
import { apiRoutes, routes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { getToken } from "@/lib/auth/session";
import { buildHref } from "@/lib/utils";

export const metadata: Metadata = { title: "Histórico da escola — EduAdmin" };

type Props = { params: { id: string }; searchParams: { pagina?: string } };

export default async function Page({ params, searchParams }: Props) {
  const pagina = Math.max(1, Math.floor(Number(searchParams.pagina)) || 1);
  const path = buildHref(`${apiRoutes.tenants}/${encodeURIComponent(params.id)}/historico`, {
    pagina,
    limite: 20,
  });
  const res = await callApi(path, undefined, getToken(), "GET");
  const lista = res.data as ListaHistorico | null;
  const ok = res.ok && Array.isArray(lista?.dados);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Histórico da escola"
        description="Quem criou, alterou, mudou o estado ou apagou a escola"
        actions={
          <Button asChild variant="outline">
            <Link href={routes.escolas}>
              <ArrowLeft aria-hidden /> Escolas
            </Link>
          </Button>
        }
      />
      {ok ? (
        <>
          <TabelaHistorico dados={lista!.dados} />
          <Paginacao
            pagina={pagina}
            total={lista!.total}
            limite={lista!.limite}
            noun={["registo", "registos"]}
            href={(n) => buildHref(routes.escolaHistorico(params.id), { pagina: n })}
          />
        </>
      ) : (
        <ErroApi res={res} />
      )}
    </div>
  );
}
