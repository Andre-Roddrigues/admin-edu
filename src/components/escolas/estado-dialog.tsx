"use client";

import { ArrowLeftRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, TextField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { internalApi } from "@/config/routes";
import { send } from "@/lib/client";
import { estadosComMotivo, estadosEscola, type Escola } from "@/lib/escolas";

export function EstadoDialog({ escola }: { escola: Escola }) {
  const router = useRouter();
  const opcoes = estadosEscola.filter((e) => e.value !== escola.estado);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [estado, setEstado] = useState<string>(opcoes[0].value);
  const [motivo, setMotivo] = useState("");
  const precisaMotivo = estadosComMotivo.includes(estado);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await send(internalApi.escolaEstado(escola.id), "PATCH", {
        estado,
        ...(motivo.trim() ? { motivo: motivo.trim() } : {}),
      });
      toast.success("Estado actualizado.", { description: escola.nome });
      setOpen(false);
      setMotivo("");
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Mudar estado" title="Mudar estado">
          <ArrowLeftRight />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <div className="pr-6">
          <DialogTitle>Mudar estado</DialogTitle>
          <DialogDescription>{escola.nome}</DialogDescription>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field id="estado" label="Novo estado">
            <Select id="estado" value={estado} onChange={(e) => setEstado(e.target.value)}>
              {opcoes.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>
          <TextField
            id="motivo"
            label={precisaMotivo ? "Motivo" : "Motivo (opcional)"}
            required={precisaMotivo}
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "A guardar…" : "Mudar estado"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
