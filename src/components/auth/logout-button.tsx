"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { internalApi, routes } from "@/config/routes";

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      const res = await fetch(internalApi.logout, { method: "POST" });
      if (!res.ok) throw new Error();
      toast.success("Sessão terminada.");
      router.replace(routes.login);
      router.refresh();
    } catch {
      toast.error("Não foi possível terminar a sessão.");
      setLoading(false);
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      onClick={logout}
      disabled={loading}
      aria-label="Terminar sessão"
      title="Terminar sessão"
    >
      <LogOut />
    </Button>
  );
}
