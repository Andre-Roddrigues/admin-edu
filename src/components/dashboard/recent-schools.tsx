import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { routes } from "@/config/routes";
import type { School } from "@/data/mock";
import { cn } from "@/lib/utils";

type RecentSchoolsProps = {
  schools: School[];
  className?: string;
};

export function RecentSchools({ schools, className }: RecentSchoolsProps) {
  return (
    <Card className={cn("p-4 shadow-none md:p-5", className)}>
      <div className="mb-2 flex items-center">
        <div className="flex-1 text-sm font-semibold md:text-[15px]">Escolas recentes</div>
        <Link href={routes.escolas} className="text-[13px] font-medium text-zinc-700 hover:underline">
          Ver todas
        </Link>
      </div>

      <ul>
        {schools.map((school) => (
          <li key={school.name} className="flex h-14 items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-[13px] font-semibold text-zinc-700">
              {school.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{school.name}</div>
              <div className="text-xs text-muted-foreground">{school.province}</div>
            </div>
            <Badge variant={school.status === "Activa" ? "success" : "warning"}>
              {school.status}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
