import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Stat } from "@/data/mock";

export function StatCard({ label, value, delta, trend }: Stat) {
  return (
    <Card className="p-4 shadow-none">
      <div className="text-xs text-zinc-600 md:text-[13px]">{label}</div>
      <div className="my-1.5 text-2xl font-bold md:text-[28px]">{value}</div>
      <Badge variant={trend === "up" ? "success" : "warning"}>{delta}</Badge>
    </Card>
  );
}
