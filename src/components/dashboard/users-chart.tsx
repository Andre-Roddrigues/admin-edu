import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Point = { label: string; value: number };

type UsersChartProps = {
  title: string;
  description: string;
  data: Point[];
  /** Altura da área do gráfico, em px. */
  height?: number;
  className?: string;
};

export function UsersChart({
  title,
  description,
  data,
  height = 290,
  className,
}: UsersChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <Card className={cn("p-4 shadow-none md:p-5", className)}>
      <div className="text-sm font-semibold md:text-[15px]">{title}</div>
      <div className="text-xs text-muted-foreground md:text-[13px]">{description}</div>

      <div
        className="mt-4 flex items-end gap-2 md:mt-5 md:gap-2.5"
        style={{ height }}
        role="img"
        aria-label={`${title}: ${description}`}
      >
        {data.map((d, i) => (
          <div
            key={`${d.label}-${i}`}
            className={cn(
              "flex-1 rounded-t-md",
              i === data.length - 1 ? "bg-primary" : "bg-border"
            )}
            style={{ height: `${(d.value / max) * 100}%` }}
          />
        ))}
      </div>

      <div className="mt-2 flex gap-2 text-center text-[11px] text-muted-foreground md:gap-2.5">
        {data.map((d, i) => (
          <div key={`${d.label}-${i}`} className="flex-1">
            {d.label}
          </div>
        ))}
      </div>
    </Card>
  );
}
