"use client";

import { History, Pencil, RotateCcw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { PlanoFormDialog } from "@/components/planos/plano-form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { internalApi, routes } from "@/config/routes";
import { send } from "@/lib/client";
import { isSuperAdmin } from "@/lib/permissions";
import type { Plano } from "@/lib/planos";

const icon = "h-8 w-8";

export function PlanoAcoes({ plano, role }: { plano: Plano; role?: string }) {
  const router = useRouter();
  const hard = isSuperAdmin(role);

  return (
    <div className="flex justify-end gap-1">
      {plano.eliminado ? (
        isSuperAdmin(role) && (
          <ConfirmDialog
            trigger={
              <Button variant="ghost" size="icon" className={icon} aria-label="Restaurar plano" title="Restaurar">
                <RotateCcw />
              </Button>
            }
            title={`Restaurar ${plano.nome}?`}
            description="O plano volta inactivo e não público. Depois, active-o ao editar."
            confirmLabel="Restaurar"
            onConfirm={async () => {
              await send(internalApi.planoRestaurar(plano.id), "PATCH");
              toast.success("Plano restaurado.");
              router.refresh();
            }}
          />
        )
      ) : (
        <>
          <PlanoFormDialog
            plano={plano}
            trigger={
              <Button variant="ghost" size="icon" className={icon} aria-label="Editar plano" title="Editar">
                <Pencil />
              </Button>
            }
          />
          <ConfirmDialog
            destructive
            trigger={
              <Button variant="ghost" size="icon" className={icon} aria-label="Apagar plano" title="Apagar">
                <Trash2 />
              </Button>
            }
            title={`Apagar ${plano.nome}?`}
            description={
              hard
                ? "O plano é removido da base de dados. Não é possível se tiver assinaturas."
                : "O plano fica eliminado, inactivo e não público. Só o Super Admin o pode restaurar."
            }
            confirmLabel="Apagar"
            onConfirm={async () => {
              const r = await send<{ message?: string }>(internalApi.plano(plano.id), "DELETE");
              toast.success(r.message ?? "Plano apagado.");
              router.refresh();
            }}
          />
        </>
      )}
      <Button asChild variant="ghost" size="icon" className={icon} title="Histórico">
        <Link href={routes.planoHistorico(plano.id)} aria-label="Ver histórico do plano">
          <History />
        </Link>
      </Button>
    </div>
  );
}
