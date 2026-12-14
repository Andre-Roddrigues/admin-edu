"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mobileNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-40 flex h-[72px] border-t bg-background px-2 pb-[max(env(safe-area-inset-bottom),8px)] md:hidden"
    >
      {mobileNavItems.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href + item.title}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors",
              active && "text-foreground"
            )}
          >
            <item.icon className="h-[22px] w-[22px]" aria-hidden />
            {item.mobileLabel}
          </Link>
        );
      })}
    </nav>
  );
}
