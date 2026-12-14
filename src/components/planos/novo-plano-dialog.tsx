"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { internalApi } from "@/config/routes";
import { funcionalidades, tiposInstancia, tiposPlano } from "@/lib/planos";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

function TextField({ id, label, ...props }: ComponentProps<"input"> & { id: string; label: string }) {
  return (
    <Field id={id} label={label}>
      <Input id={id} name={id} required {...props} />
    </Field>
  );
}

const NumberField = (props: ComponentProps<typeof TextField>) => (
  <TextField type="number" min={0} step={1} inputMode="numeric" defaultValue={0} {...props} />
);

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function NovoPlanoDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const num = (name: string) => Number(form.get(name) ?? 0);
    // A API guarda dinheiro em cêntimos e a comissão em pontos base (1% = 100).
    const cents = (name: string) => Math.round(num(name) * 100);

    const plano = {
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
      const res = await fetch(internalApi.planos, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(plano),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message);

      toast.success("Plano criado.", { description: `${plano.nome} · ${plano.codigo}` });
      setOpen(false);
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message || "Não foi possível criar o plano.");
    } finally {
      setLoading(false);
    }
  }

  const money = { step: "0.01", inputMode: "decimal" as const };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus aria-hidden /> Novo plano
        </Button>
      </DialogTrigger>
      <DialogContent>
        <div>
          <DialogTitle>Novo plano</DialogTitle>
          <DialogDescription>Os valores são em meticais (MZN).</DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField id="nome" label="Nome" placeholder="Profissional" />
            <TextField id="codigo" label="Código" placeholder="PROFISSIONAL" className="uppercase" />
            <div className="sm:col-span-2">
              <TextField
                id="descricao"
                label="Descrição"
                placeholder="Para escolas até 1000 estudantes"
                required={false}
              />
            </div>
            <Field id="tipoPlano" label="Periodicidade">
              <select id="tipoPlano" name="tipoPlano" className={selectClass}>
                {tiposPlano.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="tipoInstancia" label="Instância">
              <select id="tipoInstancia" name="tipoInstancia" className={selectClass}>
                {tiposInstancia.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField id="preco" label="Preço (MT)" {...money} defaultValue={undefined} />
            <NumberField id="taxaSetup" label="Taxa de instalação (MT)" {...money} />
            <NumberField id="comissao" label="Comissão online (%)" {...money} max={100} />
            <NumberField id="estudantesIncluidos" label="Estudantes incluídos" />
            <NumberField id="precoEstudanteExtra" label="Estudante extra (MT)" {...money} />
            <NumberField id="maxUtilizadoresStaff" label="Máx. de staff" />
            <NumberField id="maxCursos" label="Máx. de cursos" />
            <NumberField id="armazenamentoGb" label="Armazenamento (GB)" />
            <NumberField id="smsIncluidosMes" label="SMS por mês" />
            <NumberField id="diasTrial" label="Dias de teste" />
            <NumberField id="ordem" label="Ordem" />
          </div>

          <fieldset className="flex flex-wrap gap-x-6 gap-y-3">
            <legend className="mb-2 text-sm font-medium">Funcionalidades e estado</legend>
            {[
              ...funcionalidades,
              { key: "ativo", label: "Activo" },
              { key: "publico", label: "Público" },
            ].map((f) => (
              <label key={f.key} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name={f.key}
                  defaultChecked={f.key !== "api"}
                  className="h-4 w-4 accent-zinc-900"
                />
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
