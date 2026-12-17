import { LogoutButton } from "@/components/auth/logout-button";
import { Card } from "@/components/ui/card";
import { errorMessage } from "@/lib/auth/contract";

export function ErroApi({ res }: { res: { ok: boolean; status: number; data: unknown } }) {
  return (
    <Card role="alert" className="flex items-center gap-3 p-4 text-sm shadow-none">
      <span className="flex-1 text-destructive">
        {res.ok ? "A API devolveu um formato inesperado." : errorMessage(res.data, res.status)}
      </span>
      {res.status === 401 && <LogoutButton />}
    </Card>
  );
}
