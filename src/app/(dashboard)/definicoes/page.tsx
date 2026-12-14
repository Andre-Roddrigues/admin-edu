import Link from "next/link";

import { PlaceholderPage } from "@/components/dashboard/placeholder-page";
import { Button } from "@/components/ui/button";
import { navGroups } from "@/config/navigation";
import { routes } from "@/config/routes";

export default function Page() {
  // No telemóvel não há sidebar: estas secções não cabem na barra inferior.
  const extras = navGroups
    .flatMap((g) => g.items)
    .filter((i) => !i.mobileLabel && i.href !== routes.definicoes);

  return (
    <div className="space-y-5">
      <nav aria-label="Mais secções" className="grid gap-2 md:hidden">
        {extras.map((item) => (
          <Button key={item.href} asChild variant="outline" className="justify-start">
            <Link href={item.href}>
              <item.icon aria-hidden /> {item.title}
            </Link>
          </Button>
        ))}
      </nav>
      <PlaceholderPage title="Definições" />
    </div>
  );
}
