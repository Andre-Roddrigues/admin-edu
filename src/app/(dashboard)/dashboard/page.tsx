import type { Metadata } from "next";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { RecentSchools } from "@/components/dashboard/recent-schools";
import { StatCard } from "@/components/dashboard/stat-card";
import { UsersChart } from "@/components/dashboard/users-chart";
import { Button } from "@/components/ui/button";
import { monthlyUsers, recentSchools, stats, weeklyUsers } from "@/data/mock";

export const metadata: Metadata = { title: "Dashboard — EduAdmin" };

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Visão geral"
        description="Resumo da plataforma"
        actions={
          <Button className="hidden md:inline-flex">
            <Plus /> Nova escola
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        {/* Desktop: gráfico anual. Telemóvel: gráfico semanal compacto. */}
        <UsersChart
          title="Novos utilizadores"
          description="Últimos 12 meses"
          data={monthlyUsers}
          className="hidden md:block"
        />
        <UsersChart
          title="Novos utilizadores"
          description="Esta semana"
          data={weeklyUsers}
          height={80}
          className="md:hidden"
        />
        <RecentSchools schools={recentSchools} />
      </div>
    </div>
  );
}
