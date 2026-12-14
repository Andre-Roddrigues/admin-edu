import Link from "next/link";

import { PlaceholderPage } from "@/components/dashboard/placeholder-page";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";

export default function Page() {
  return (
    <div className="space-y-4">
      <PlaceholderPage title="Utilizadores" />
      <Button asChild>
        <Link href={routes.register}>Registar utilizador</Link>
      </Button>
    </div>
  );
}
