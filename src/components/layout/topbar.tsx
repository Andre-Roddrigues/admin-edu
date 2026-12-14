import { Bell, Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/logout-button";
import { Logo } from "@/components/layout/logo";
import type { SessionUser } from "@/lib/auth/contract";
import { initials } from "@/lib/utils";

export function Topbar({ user }: { user: SessionUser }) {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      {/* No telemóvel mostramos o logótipo; no desktop a sidebar já o tem */}
      <div className="md:hidden">
        <Logo />
      </div>

      <div className="hidden h-[38px] w-full max-w-sm items-center gap-2 rounded-lg border px-3 text-sm text-muted-foreground md:flex">
        <Search className="h-[18px] w-[18px]" aria-hidden />
        <span>Pesquisar escolas, utilizadores…</span>
      </div>

      <div className="flex-1" />

      <Button variant="outline" size="icon" aria-label="Notificações">
        <Bell className="h-[18px] w-[18px]" />
      </Button>
      <Avatar className="h-9 w-9 md:hidden">
        <AvatarFallback className="text-[13px]">{initials(user.name)}</AvatarFallback>
      </Avatar>
      <LogoutButton className="md:hidden" />
    </header>
  );
}
