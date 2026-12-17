export const tiposEnsino = [
  { value: "MEDIO", label: "Médio" },
  { value: "SUPERIOR", label: "Superior" },
  { value: "TECNICO_PROFISSIONAL", label: "Técnico-profissional" },
  { value: "MISTO", label: "Misto" },
] as const;

export const estadosEscola = [
  { value: "PROVISIONING", label: "Em preparação", badge: "secondary" },
  { value: "ACTIVE", label: "Activa", badge: "success" },
  { value: "SUSPENDED", label: "Suspensa", badge: "warning" },
  { value: "FAILED", label: "Falhou", badge: "destructive" },
  { value: "CANCELED", label: "Cancelada", badge: "outline" },
] as const;

/** Estados em que a API exige um motivo. */
export const estadosComMotivo: string[] = ["SUSPENDED", "CANCELED"];

export type Escola = {
  id: string;
  dominio: string;
  nome: string;
  nomeCurto?: string | null;
  tipoEnsino: string;
  nuit?: string | null;
  cidade?: string | null;
  endereco?: string | null;
  telefone?: string | null;
  email?: string | null;
  corPrimaria?: string | null;
  logotipo?: string | null;
  /** URL completo do logótipo (preenchido no servidor). */
  logoUrl?: string;
  estado: string;
  criadoPor?: { nome?: string; email?: string };
};

export type ListaEscolas = { dados: Escola[]; total: number; pagina: number; limite: number };

export const MAX_LOGO_BYTES = 2 * 1024 * 1024;

export const tipoEnsinoLabel = (v: string) => tiposEnsino.find((t) => t.value === v)?.label ?? v;
export const estadoInfo = (v: string) => estadosEscola.find((e) => e.value === v);
