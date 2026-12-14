// Dados fictícios. Substitua por chamadas à API quando estiver pronta.

export type Stat = {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
};

export const stats: Stat[] = [
  { label: "Escolas", value: "128", delta: "+6 este mês", trend: "up" },
  { label: "Utilizadores", value: "14.320", delta: "+4,2%", trend: "up" },
  { label: "Alunos activos", value: "11.842", delta: "+2,8%", trend: "up" },
  { label: "Sessões hoje", value: "2.431", delta: "−1,1%", trend: "down" },
];

export const monthlyUsers = [
  { label: "Jan", value: 90 },
  { label: "Fev", value: 110 },
  { label: "Mar", value: 130 },
  { label: "Abr", value: 120 },
  { label: "Mai", value: 160 },
  { label: "Jun", value: 150 },
  { label: "Jul", value: 190 },
  { label: "Ago", value: 180 },
  { label: "Set", value: 220 },
  { label: "Out", value: 210 },
  { label: "Nov", value: 250 },
  { label: "Dez", value: 290 },
];

export const weeklyUsers = [
  { label: "S", value: 30 },
  { label: "T", value: 44 },
  { label: "Q", value: 38 },
  { label: "Q", value: 56 },
  { label: "S", value: 50 },
  { label: "S", value: 64 },
  { label: "D", value: 80 },
];

export type School = {
  initials: string;
  name: string;
  province: string;
  status: "Activa" | "Pendente";
};

export const recentSchools: School[] = [
  { initials: "SM", name: "ES da Matola", province: "Maputo", status: "Activa" },
  { initials: "EP", name: "EPC 25 de Setembro", province: "Gaza", status: "Activa" },
  { initials: "IC", name: "Instituto Comercial", province: "Nampula", status: "Pendente" },
  { initials: "XX", name: "EP de Xai-Xai", province: "Gaza", status: "Activa" },
  { initials: "CH", name: "Colégio Horizonte", province: "Sofala", status: "Pendente" },
];
