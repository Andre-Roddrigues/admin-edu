import type { Metadata } from "next";

import { PageHeader } from "@/components/dashboard/page-header";
import { EscolaAcoes } from "@/components/escolas/escola-acoes";
import { EscolaFormDialog } from "@/components/escolas/escola-form-dialog";
import { ErroApi } from "@/components/shared/erro-api";
import { Paginacao } from "@/components/shared/paginacao";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiRoutes, routes } from "@/config/routes";
import { apiFileUrl, callApi } from "@/lib/auth/api";
import { getSessionUser, getToken } from "@/lib/auth/session";
import { estadoInfo, estadosEscola, tipoEnsinoLabel, tiposEnsino, type ListaEscolas } from "@/lib/escolas";
import { buildHref } from "@/lib/utils";

export const metadata: Metadata = { title: "Escolas — EduAdmin" };

type Props = {
  searchParams: { pagina?: string; pesquisa?: string; estado?: string; tipoEnsino?: string };
};

const valido = (v: string | undefined, opcoes: readonly { value: string }[]) =>
  opcoes.some((o) => o.value === v) ? v : undefined;

export default async function EscolasPage({ searchParams }: Props) {
  const role = getSessionUser()?.role;
  const pagina = Math.max(1, Math.floor(Number(searchParams.pagina)) || 1);
  const pesquisa = typeof searchParams.pesquisa === "string" ? searchParams.pesquisa : "";
  const estado = valido(searchParams.estado, estadosEscola);
  const tipoEnsino = valido(searchParams.tipoEnsino, tiposEnsino);

  const res = await callApi(
    buildHref(apiRoutes.tenants, { pagina, limite: 20, pesquisa, estado, tipoEnsino }),
    undefined,
    getToken(),
    "GET",
  );
  const lista = res.data as ListaEscolas | null;
  const ok = res.ok && Array.isArray(lista?.dados);
  const escolas = ok ? lista!.dados : [];

  return (
    <div className="space-y-5">
      <PageHeader title="Escolas" description="Escolas registadas na plataforma" actions={<EscolaFormDialog />} />

      <form action={routes.escolas} className="flex flex-wrap items-center gap-2">
        <Input
          key={pesquisa}
          name="pesquisa"
          defaultValue={pesquisa}
          placeholder="Nome, domínio ou NUIT"
          aria-label="Procurar escolas"
          className="min-w-52 max-w-sm flex-1"
        />
        <Select name="estado" defaultValue={estado ?? ""} aria-label="Estado" className="w-auto">
          <option value="">Todos os estados</option>
          {estadosEscola.map((e) => (
            <option key={e.value} value={e.value}>
              {e.label}
            </option>
          ))}
        </Select>
        <Select name="tipoEnsino" defaultValue={tipoEnsino ?? ""} aria-label="Tipo de ensino" className="w-auto">
          <option value="">Todos os tipos</option>
          {tiposEnsino.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        <Button type="submit" variant="outline">
          Filtrar
        </Button>
      </form>

      {!ok ? (
        <ErroApi res={res} />
      ) : (
        <Card className="shadow-none">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Escola</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Cidade</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Criada por</TableHead>
                <TableHead className="text-right">Acções</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {escolas.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                    {pesquisa || estado || tipoEnsino ? "Nenhuma escola encontrada." : "Ainda não há escolas."}
                  </TableCell>
                </TableRow>
              )}
              {escolas.map((escola) => {
                const info = estadoInfo(escola.estado);
                const logoUrl = apiFileUrl(escola.logotipo);
                return (
                  <TableRow key={escola.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-secondary text-xs font-semibold">
                          {logoUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={logoUrl} alt="" className="h-full w-full object-contain" />
                          ) : (
                            (escola.nomeCurto ?? escola.nome).slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{escola.nomeCurto || escola.nome}</div>
                          <div className="text-xs text-muted-foreground">{escola.dominio}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{tipoEnsinoLabel(escola.tipoEnsino)}</TableCell>
                    <TableCell>{escola.cidade || "—"}</TableCell>
                    <TableCell>
                      <Badge variant={info?.badge ?? "secondary"}>{info?.label ?? escola.estado}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{escola.criadoPor?.nome ?? "—"}</TableCell>
                    <TableCell>
                      <EscolaAcoes escola={escola} role={role} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}

      {ok && (
        <Paginacao
          pagina={pagina}
          total={lista!.total}
          limite={lista!.limite}
          noun={["escola", "escolas"]}
          href={(n) => buildHref(routes.escolas, { pagina: n, pesquisa, estado, tipoEnsino })}
        />
      )}
    </div>
  );
}
