"use client";

import { History, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { EscolaFormDialog } from "@/components/escolas/escola-form-dialog";
import { EstadoDialog } from "@/components/escolas/estado-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { internalApi, routes } from "@/config/routes";
import { send } from "@/lib/client";
import type { Escola } from "@/lib/escolas";
import { isAdmin, isSuperAdmin } from "@/lib/permissions";

const icon = "h-8 w-8";

export function EscolaAcoes({ escola, role }: { escola: Escola; role?: string }) {
  const router = useRouter();
  const admin = isAdmin(role);
  const cancelada = escola.estado === "CANCELED";

  return (
    <div className="flex justify-end gap-1">
      {!cancelada && (
        <EscolaFormDialog
          escola={escola}
          trigger={
            <Button variant="ghost" size="icon" className={icon} aria-label="Editar escola" title="Editar">
              <Pencil />
            </Button>
          }
        />
      )}
      {admin && <EstadoDialog escola={escola} />}
      {admin && (
        <ConfirmDialog
          destructive
          askReason
          trigger={
            <Button variant="ghost" size="icon" className={icon} aria-label="Apagar escola" title="Apagar">
              <Trash2 />
            </Button>
          }
          title={`Apagar ${escola.nome}?`}
          description={
            isSuperAdmin(role)
              ? "A escola é removida da base de dados. Não é possível se tiver assinaturas ou faturas."
              : "A escola não é removida: passa a Cancelada e pode ser reactivada em Mudar estado."
          }
          confirmLabel="Apagar"
          onConfirm={async (motivo) => {
            const r = await send<{ message?: string }>(
              internalApi.escola(escola.id),
              "DELETE",
              motivo ? { motivo } : undefined,
            );
            toast.success(r.message ?? "Escola apagada.");
            router.refresh();
          }}
        />
      )}
      <Button asChild variant="ghost" size="icon" className={icon} title="Histórico">
        <Link href={routes.escolaHistorico(escola.id)} aria-label="Ver histórico da escola">
          <History />
        </Link>
      </Button>
    </div>
  );
}
