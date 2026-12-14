import type { Metadata } from "next";
import Link from "next/link";

import { LogoutButton } from "@/components/auth/logout-button";
import { PageHeader } from "@/components/dashboard/page-header";
import { NovoPlanoDialog } from "@/components/planos/novo-plano-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiRoutes, routes } from "@/config/routes";
import { callApi } from "@/lib/auth/api";
import { errorMessage } from "@/lib/auth/contract";
import { getToken } from "@/lib/auth/session";
import { formatarPreco, tipoPlanoLabel, type ListaPlanos } from "@/lib/planos";

export const metadata: Metadata = { title: "Planos — EduAdmin" };

type Props = { searchParams: { pagina?: string; pesquisa?: string } };

export default async function PlanosPage({ searchParams }: Props) {
  const pagina = Math.max(1, Math.floor(Number(searchParams.pagina)) || 1);
  const pesquisa = typeof searchParams.pesquisa === "string" ? searchParams.pesquisa : "";

  const query = new URLSearchParams({ pagina: String(pagina), limite: "20" });
  if (pesquisa) query.set("pesquisa", pesquisa);

  const res = await callApi(`${apiRoutes.planos}?${query}`, undefined, getToken(), "GET");
  const lista = res.data as ListaPlanos | null;
  const ok = res.ok && Array.isArray(lista?.dados);
  const planos = ok ? lista!.dados : [];
  const total = ok ? lista!.total : 0;
  const paginas = Math.max(1, Math.ceil(total / (lista?.limite || 20)));

  const hrefPagina = (n: number) => {
    const q = new URLSearchParams({ pagina: String(n) });
    if (pesquisa) q.set("pesquisa", pesquisa);
    return `${routes.planos}?${q}`;
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Planos"
        description="Planos de subscrição das escolas"
        actions={<NovoPlanoDialog />}
      />

      <form action={routes.planos} className="flex max-w-md gap-2">
        <Input
          key={pesquisa}
          name="pesquisa"
          defaultValue={pesquisa}
          placeholder="Procurar por código ou nome"
          aria-label="Procurar planos"
        />
        <Button type="submit" variant="outline">
          Procurar
        </Button>
      </form>

      {!ok ? (
        <Card role="alert" className="flex items-center gap-3 p-4 text-sm shadow-none">
          <span className="flex-1 text-destructive">
            {res.ok ? "A API devolveu um formato inesperado." : errorMessage(res.data, res.status)}
          </span>
          {res.status === 401 && <LogoutButton />}
        </Card>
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {planos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                    {pesquisa ? "Nenhum plano encontrado." : "Ainda não há planos."}
                  </TableCell>
                </TableRow>
              )}
              {planos.map((plano) => (
                <TableRow key={plano.id}>
                  <TableCell>
                    <div className="font-medium">{plano.nome}</div>
                    <div className="text-xs text-muted-foreground">{plano.codigo}</div>
                  </TableCell>
                  <TableCell>{tipoPlanoLabel(plano.tipoPlano)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatarPreco(plano.preco, plano.moeda)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{plano.estudantesIncluidos}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.maxUtilizadoresStaff}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.maxCursos}</TableCell>
                  <TableCell className="text-right tabular-nums">{plano.diasTrial} dias</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Badge variant={plano.ativo ? "success" : "warning"}>
                        {plano.ativo ? "Activo" : "Inactivo"}
                      </Badge>
                      {plano.publico && <Badge variant="secondary">Público</Badge>}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {ok && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {total} {total === 1 ? "plano" : "planos"} · página {pagina} de {paginas}
          </span>
          <div className="flex gap-2">
            {[
              { label: "Anterior", page: pagina - 1, enabled: pagina > 1 },
              { label: "Seguinte", page: pagina + 1, enabled: pagina < paginas },
            ].map((b) =>
              b.enabled ? (
                <Button key={b.label} asChild variant="outline" size="sm">
                  <Link href={hrefPagina(b.page)}>{b.label}</Link>
                </Button>
              ) : (
                <Button key={b.label} variant="outline" size="sm" disabled>
                  {b.label}
                </Button>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}
