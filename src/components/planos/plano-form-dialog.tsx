"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, NumberField, TextField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { internalApi } from "@/config/routes";
import { send } from "@/lib/client";
import { funcionalidades, tiposInstancia, tiposPlano, type Plano } from "@/lib/planos";

type Props = { plano?: Plano; trigger?: ReactNode };

export function PlanoFormDialog({ plano, trigger }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const editar = Boolean(plano);

  // A API guarda dinheiro em cêntimos e a comissão em pontos base (1% = 100).
  const v = (n: number | undefined, escala = 1) => (plano ? (n ?? 0) / escala : 0);
  const money = { step: "0.01", inputMode: "decimal" as const };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const num = (name: string) => Number(form.get(name) ?? 0);
    const cents = (name: string) => Math.round(num(name) * 100);

    const dados = {
      codigo: text("codigo").toUpperCase(),
      nome: text("nome"),
      descricao: text("descricao") || undefined,
      tipoInstancia: text("tipoInstancia"),
      moeda: "MZN",
      tipoPlano: text("tipoPlano"),
      preco: cents("preco"),
      taxaSetup: cents("taxaSetup"),
      estudantesIncluidos: num("estudantesIncluidos"),
      precoEstudanteExtra: cents("precoEstudanteExtra"),
      maxUtilizadoresStaff: num("maxUtilizadoresStaff"),
      maxCursos: num("maxCursos"),
      armazenamentoGb: num("armazenamentoGb"),
      smsIncluidosMes: num("smsIncluidosMes"),
      comissaoOnlineBps: cents("comissao"),
      funcionalidades: Object.fromEntries(funcionalidades.map((f) => [f.key, form.has(f.key)])),
      diasTrial: num("diasTrial"),
      ativo: form.has("ativo"),
      publico: form.has("publico"),
      ordem: num("ordem"),
    };

    setLoading(true);
    try {
      if (plano) await send(internalApi.plano(plano.id), "PATCH", dados);
      else await send(internalApi.planos, "POST", dados);
      toast.success(editar ? "Plano actualizado." : "Plano criado.", {
        description: `${dados.nome} · ${dados.codigo}`,
      });
      setOpen(false);
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const estado = [
    ...funcionalidades,
    { key: "ativo", label: "Activo" },
    { key: "publico", label: "Público" },
  ];
  const marcado = (key: string) => {
    if (!plano) return key !== "api";
    if (key === "ativo") return plano.ativo;
    if (key === "publico") return plano.publico;
    return Boolean(plano.funcionalidades?.[key]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button>
            <Plus aria-hidden /> Novo plano
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <div>
          <DialogTitle>{editar ? `Editar ${plano!.nome}` : "Novo plano"}</DialogTitle>
          <DialogDescription>Os valores são em meticais (MZN).</DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField id="nome" label="Nome" placeholder="Profissional" required defaultValue={plano?.nome} />
            <TextField
              id="codigo"
              label="Código"
              placeholder="PROFISSIONAL"
              className="uppercase"
              required
              defaultValue={plano?.codigo}
            />
            <div className="sm:col-span-2">
              <TextField
                id="descricao"
                label="Descrição"
                placeholder="Para escolas até 1000 estudantes"
                defaultValue={plano?.descricao}
              />
            </div>
            <Field id="tipoPlano" label="Periodicidade">
              <Select id="tipoPlano" name="tipoPlano" defaultValue={plano?.tipoPlano}>
                {tiposPlano.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id="tipoInstancia" label="Instância">
              <Select id="tipoInstancia" name="tipoInstancia" defaultValue={plano?.tipoInstancia}>
                {tiposInstancia.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField id="preco" label="Preço (MT)" {...money} defaultValue={plano ? v(plano.preco, 100) : undefined} />
            <NumberField id="taxaSetup" label="Taxa de instalação (MT)" {...money} defaultValue={v(plano?.taxaSetup, 100)} />
            <NumberField id="comissao" label="Comissão online (%)" {...money} max={100} defaultValue={v(plano?.comissaoOnlineBps, 100)} />
            <NumberField id="estudantesIncluidos" label="Estudantes incluídos" defaultValue={v(plano?.estudantesIncluidos)} />
            <NumberField id="precoEstudanteExtra" label="Estudante extra (MT)" {...money} defaultValue={v(plano?.precoEstudanteExtra, 100)} />
            <NumberField id="maxUtilizadoresStaff" label="Máx. de staff" defaultValue={v(plano?.maxUtilizadoresStaff)} />
            <NumberField id="maxCursos" label="Máx. de cursos" defaultValue={v(plano?.maxCursos)} />
            <NumberField id="armazenamentoGb" label="Armazenamento (GB)" defaultValue={v(plano?.armazenamentoGb)} />
            <NumberField id="smsIncluidosMes" label="SMS por mês" defaultValue={v(plano?.smsIncluidosMes)} />
            <NumberField id="diasTrial" label="Dias de teste" defaultValue={v(plano?.diasTrial)} />
            <NumberField id="ordem" label="Ordem" defaultValue={v(plano?.ordem)} />
          </div>

          <fieldset className="flex flex-wrap gap-x-6 gap-y-3">
            <legend className="mb-2 text-sm font-medium">Funcionalidades e estado</legend>
            {estado.map((f) => (
              <label key={f.key} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name={f.key} defaultChecked={marcado(f.key)} className="h-4 w-4 accent-zinc-900" />
                {f.label}
              </label>
            ))}
          </fieldset>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "A guardar…" : "Guardar plano"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
