import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { roleLabel } from "@/config/roles";
import { formatarData } from "@/lib/utils";

export type EntradaHistorico = {
  id: string;
  acao: string;
  criadoEm: string;
  ip?: string;
  utilizador?: { nome?: string; email?: string; role?: string };
  antes?: Record<string, unknown> | null;
  depois?: Record<string, unknown> | null;
};

export type ListaHistorico = { dados: EntradaHistorico[]; total: number; pagina: number; limite: number };

function Json({ label, value }: { label: string; value?: Record<string, unknown> | null }) {
  if (!value || Object.keys(value).length === 0) return null;
  return (
    <div>
      <div className="mb-1 text-xs font-medium text-muted-foreground">{label}</div>
      <pre className="max-h-64 overflow-auto rounded-md bg-muted p-3 text-xs">
        {JSON.stringify(value, null, 2)}
      </pre>
    </div>
  );
}

export function TabelaHistorico({ dados }: { dados: EntradaHistorico[] }) {
  return (
    <Card className="shadow-none">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Data</TableHead>
            <TableHead>Quem</TableHead>
            <TableHead>Acção</TableHead>
            <TableHead>Detalhes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dados.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                Sem registos no histórico.
              </TableCell>
            </TableRow>
          )}
          {dados.map((e) => (
            <TableRow key={e.id} className="align-top">
              <TableCell className="tabular-nums">{formatarData(e.criadoEm)}</TableCell>
              <TableCell>
                <div className="font-medium">{e.utilizador?.nome ?? "—"}</div>
                <div className="text-xs text-muted-foreground">
                  {[e.utilizador?.email, roleLabel(e.utilizador?.role)].filter(Boolean).join(" · ")}
                </div>
              </TableCell>
              <TableCell className="font-mono text-xs">{e.acao}</TableCell>
              <TableCell className="min-w-64 whitespace-normal">
                <details>
                  <summary className="cursor-pointer text-sm text-muted-foreground">
                    Ver antes / depois
                  </summary>
                  <div className="mt-2 space-y-3">
                    <Json label="Antes" value={e.antes} />
                    <Json label="Depois" value={e.depois} />
                    {e.ip && <div className="text-xs text-muted-foreground">IP: {e.ip}</div>}
                  </div>
                </details>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
