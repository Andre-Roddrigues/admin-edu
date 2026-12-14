import { PageHeader } from "@/components/dashboard/page-header";
import { Card } from "@/components/ui/card";

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="space-y-5">
      <PageHeader title={title} description="Esta secção ainda não foi construída." />
      <Card className="flex h-48 items-center justify-center border-dashed p-6 text-sm text-muted-foreground shadow-none">
        Comece a construir {title.toLowerCase()} em src/app/(dashboard).
      </Card>
    </div>
  );
}
