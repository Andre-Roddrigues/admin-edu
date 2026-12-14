import {
  BarChart3,
  Building2,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  Menu,
  SlidersHorizontal,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react";

import { routes } from "./routes";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Rótulo curto usado na barra inferior (telemóvel). Se existir, o item aparece lá. */
  mobileLabel?: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/**
 * Fonte única de navegação.
 * Para adicionar um link novo: acrescente a rota em routes.ts, um item aqui
 * e crie a página em src/app/(dashboard)/<rota>/page.tsx. A sidebar actualiza sozinha.
 */
export const navGroups: NavGroup[] = [
  {
    label: "Gestão",
    items: [
      { title: "Dashboard", href: routes.dashboard, icon: LayoutDashboard, mobileLabel: "Início" },
      { title: "Escolas", href: routes.escolas, icon: Building2, mobileLabel: "Escolas" },
      { title: "Planos", href: routes.planos, icon: Tags },
      { title: "Utilizadores", href: routes.utilizadores, icon: Users, mobileLabel: "Utilizadores" },
      { title: "Turmas", href: routes.turmas, icon: GraduationCap },
      { title: "Relatórios", href: routes.relatorios, icon: BarChart3, mobileLabel: "Relatórios" },
    ],
  },
  {
    label: "Sistema",
    items: [
      { title: "Finanças", href: routes.financas, icon: CreditCard },
      { title: "Definições", href: routes.definicoes, icon: SlidersHorizontal },
    ],
  },
];

/** Último separador da barra inferior: abre as Definições. */
export const mobileMoreItem: NavItem = {
  title: "Mais",
  href: routes.definicoes,
  icon: Menu,
  mobileLabel: "Mais",
};

export const mobileNavItems: NavItem[] = [
  ...navGroups.flatMap((g) => g.items).filter((i) => i.mobileLabel),
  mobileMoreItem,
];
