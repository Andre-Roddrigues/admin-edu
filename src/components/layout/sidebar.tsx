"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { LogoutButton } from "@/components/auth/logout-button";
import { Logo } from "@/components/layout/logo";
import { navGroups } from "@/config/navigation";
import { roleLabel } from "@/config/roles";
import type { SessionUser } from "@/lib/auth/contract";
import { cn, initials } from "@/lib/utils";

export function Sidebar({ user }: { user: SessionUser }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r bg-background p-4 md:flex">
      <div className="px-1 pb-2 pt-1">
        <Logo />
      </div>

      <nav className="flex-1 overflow-y-auto" aria-label="Navegação principal">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="mb-1 ml-3 mt-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {group.label}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-accent hover:text-foreground",
                        active && "bg-accent text-foreground"
                      )}
                    >
                      <item.icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <Card className="flex items-center gap-2.5 p-2.5 shadow-none">
        <Avatar className="h-9 w-9">
          <AvatarFallback className="text-[13px]">{initials(user.name)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-sm font-semibold" title={user.email}>{user.name}</div>
          <div className="truncate text-xs uppercase text-muted-foreground">
            {roleLabel(user.role) ?? user.email}
          </div>
        </div>
        <LogoutButton className="h-8 w-8 shrink-0" />
      </Card>
    </aside>
  );
}
