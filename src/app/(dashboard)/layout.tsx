import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { routes } from "@/config/routes";
import { getSessionUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = getSessionUser();
  if (!user) redirect(routes.login);

  return (
    <div className="flex min-h-screen bg-muted/40">
      <Sidebar user={user} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar user={user} />
        {/* pb-24: espaço para a barra inferior no telemóvel */}
        <main className="flex-1 p-4 pb-24 md:p-6 md:pb-6">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
