import Link from "next/link";

import { Button } from "@/components/ui/button";

type Props = {
  pagina: number;
  total: number;
  limite: number;
  noun: [singular: string, plural: string];
  href: (pagina: number) => string;
};

export function Paginacao({ pagina, total, limite, noun, href }: Props) {
  const paginas = Math.max(1, Math.ceil(total / (limite || 20)));
  const botoes = [
    { label: "Anterior", page: pagina - 1, enabled: pagina > 1 },
    { label: "Seguinte", page: pagina + 1, enabled: pagina < paginas },
  ];
  return (
    <div className="flex items-center justify-between text-sm text-muted-foreground">
      <span>
        {total} {total === 1 ? noun[0] : noun[1]} · página {pagina} de {paginas}
      </span>
      <div className="flex gap-2">
        {botoes.map((b) =>
          b.enabled ? (
            <Button key={b.label} asChild variant="outline" size="sm">
              <Link href={href(b.page)}>{b.label}</Link>
            </Button>
          ) : (
            <Button key={b.label} variant="outline" size="sm" disabled>
              {b.label}
            </Button>
          ),
        )}
      </div>
    </div>
  );
}
