import type { Metadata } from "next";

import { PageHeader } from "@/components/dashboard/page-header";
import { PlanoAcoes } from "@/components/planos/plano-acoes";
import { PlanoFormDialog } from "@/components/planos/plano-form-dialog";
import { ErroApi } from "@/components/shared/erro-api";
import { Paginacao } from "@/components/shared/paginacao";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiRoutes, routes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { getSessionUser, getToken } from "@/lib/auth/session";
import { isAdmin } from "@/lib/permissions";
import { formatarPreco, tipoPlanoLabel, type ListaPlanos } from "@/lib/planos";
import { buildHref } from "@/lib/utils";

export const metadata: Metadata = { title: "Planos — EduAdmin" };

type Props = { searchParams: { pagina?: string; pesquisa?: string; eliminados?: string } };

export default async function PlanosPage({ searchParams }: Props) {
  const role = getSessionUser()?.role;
  const admin = isAdmin(role);
  const pagina = Math.max(1, Math.floor(Number(searchParams.pagina)) || 1);
  const pesquisa = typeof searchParams.pesquisa === "string" ? searchParams.pesquisa : "";
  const eliminados = admin && searchParams.eliminados === "1";

  const path = buildHref(apiRoutes.planos, {
    pagina,
    limite: 20,
    pesquisa,
    incluirEliminados: eliminados ? "true" : undefined,
  });
  const res = await callApi(path, undefined, getToken(), "GET");
  const lista = res.data as ListaPlanos | null;
  const ok = res.ok && Array.isArray(lista?.dados);
  const planos = ok ? lista!.dados : [];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Planos"
        description="Planos de subscrição das escolas"
        actions={admin ? <PlanoFormDialog /> : undefined}
      />

      <form action={routes.planos} className="flex max-w-xl flex-wrap items-center gap-2">
        <Input
          key={pesquisa}
          name="pesquisa"
          defaultValue={pesquisa}
          placeholder="Procurar por código ou nome"
          aria-label="Procurar planos"
          className="min-w-52 flex-1"
        />
        {admin && (
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="eliminados"
              value="1"
              defaultChecked={eliminados}
              className="h-4 w-4 accent-zinc-900"
            />
            Mostrar eliminados
          </label>
        )}
        <Button type="submit" variant="outline">
          Procurar
        </Button>
      </form>

      {!ok ? (
        <ErroApi res={res} />
      ) : (
        <Card className="shadow-none">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plano</TableHead>
                <TableHead>Periodicidade</TableHead>
                <TableHead className="text-right">Preço</TableHead>
                <TableHead className="text-right">Estudantes</TableHead>
                <TableHead className="text-right">Staff</TableHead>
                <TableHead className="text-right">Cursos</TableHead>
                <TableHead className="text-right">Teste</TableHead>
                <TableHead>Estado</TableHead>
                {admin && <TableHead className="text-right">Acções</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {planos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center text-muted-foreground">
                    {pesquisa ? "Nenhum plano encontrado." : "Ainda não há planos."}
                  </TableCell>
                </TableRow>
              )}
              {planos.map((plano) => (
                <TableRow key={plano.id} className={plano.eliminado ? "opacity-60" : undefined}>
                  <TableCell>
                    <div className="font-medium">{plano.nome}</div>
                    <div className="text-xs text-muted-foreground">{plano.codigo}</div>
                  </TableCell>
                  <TableCell>{tipoPlanoLabel(plano.tipoPlano)}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatarPreco(plano.preco, plano.moeda)}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.estudantesIncluidos}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.maxUtilizadoresStaff}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.maxCursos}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.diasTrial} dias</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {plano.eliminado ? (
                        <Badge variant="destructive">Eliminado</Badge>
                      ) : (
                        <Badge variant={plano.ativo ? "success" : "warning"}>
                          {plano.ativo ? "Activo" : "Inactivo"}
                        </Badge>
                      )}
                      {plano.publico && <Badge variant="secondary">Público</Badge>}
                    </div>
                  </TableCell>
                  {admin && (
                    <TableCell>
                      <PlanoAcoes plano={plano} role={role} />
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {ok && (
        <Paginacao
          pagina={pagina}
          total={lista!.total}
          limite={lista!.limite}
          noun={["plano", "planos"]}
          href={(n) =>
            buildHref(routes.planos, { pagina: n, pesquisa, eliminados: eliminados ? "1" : undefined })
          }
        />
      )}
    </div>
  );
}
