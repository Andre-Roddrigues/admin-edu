"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, TextField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { internalApi } from "@/config/routes";
import { send } from "@/lib/client";
import { MAX_LOGO_BYTES, tiposEnsino, type Escola } from "@/lib/escolas";

type Props = { escola?: Escola; trigger?: ReactNode };

export function EscolaFormDialog({ escola, trigger }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const editar = Boolean(escola);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const logo = form.get("logotipo");
    if (logo instanceof File && logo.size === 0) form.delete("logotipo");
    else if (logo instanceof File && logo.size > MAX_LOGO_BYTES) {
      toast.error("O logótipo tem mais de 2 MB.");
      return;
    }

    setLoading(true);
    try {
      if (escola) await send(internalApi.escola(escola.id), "PATCH", form);
      else await send(internalApi.escolas, "POST", form);
      toast.success(editar ? "Escola actualizada." : "Escola criada.", {
        description: String(form.get("nome")),
      });
      setOpen(false);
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
        {trigger ?? (
          <Button>
            <Plus aria-hidden /> Nova escola
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <div>
          <DialogTitle>{editar ? `Editar ${escola!.nome}` : "Nova escola"}</DialogTitle>
          <DialogDescription>
            {editar ? "O domínio não pode ser alterado." : "A escola fica em preparação até ser activada."}
          </DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {editar ? (
              <TextField id="dominio" label="Domínio" value={escola!.dominio} disabled readOnly />
            ) : (
              <TextField
                id="dominio"
                label="Domínio (subdomínio)"
                placeholder="isutc"
                required
                minLength={3}
                maxLength={63}
                pattern="[a-z0-9\-]{3,63}"
                title="Letras minúsculas, números e hífen (3 a 63 caracteres)"
                autoCapitalize="none"
              />
            )}
            <Field id="tipoEnsino" label="Tipo de ensino">
              <Select id="tipoEnsino" name="tipoEnsino" defaultValue={escola?.tipoEnsino} required>
                {tiposEnsino.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="sm:col-span-2">
              <TextField id="nome" label="Nome" required defaultValue={escola?.nome} />
            </div>
            <TextField id="nomeCurto" label="Nome curto" placeholder="ISUTC" defaultValue={escola?.nomeCurto ?? ""} />
            <TextField
              id="nuit"
              label="NUIT"
              inputMode="numeric"
              pattern="[0-9]{9}"
              title="9 dígitos"
              placeholder="9 dígitos"
              defaultValue={escola?.nuit ?? ""}
            />
            <TextField id="cidade" label="Cidade" defaultValue={escola?.cidade ?? ""} />
            <TextField id="telefone" label="Telefone" type="tel" defaultValue={escola?.telefone ?? ""} />
            <div className="sm:col-span-2">
              <TextField id="endereco" label="Endereço" defaultValue={escola?.endereco ?? ""} />
            </div>
            <TextField id="email" label="Email" type="email" defaultValue={escola?.email ?? ""} />
            <Field id="corPrimaria" label="Cor primária">
              <input
                id="corPrimaria"
                name="corPrimaria"
                type="color"
                defaultValue={escola?.corPrimaria ?? "#0F6E56"}
                className="h-10 w-full cursor-pointer rounded-md border border-input bg-background p-1"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field id="logotipo" label={editar ? "Novo logótipo (opcional)" : "Logótipo"}>
                <input
                  id="logotipo"
                  name="logotipo"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  required={!editar}
                  className="block w-full text-sm file:mr-3 file:rounded-md file:border file:border-input file:bg-background file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-accent"
                />
                <p className="text-xs text-muted-foreground">PNG, JPEG ou WebP, até 2 MB.</p>
              </Field>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "A guardar…" : "Guardar escola"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
