/** Tipos e formatação dos planos (conforme a documentação de /plataform/planos). */
export const tiposPlano = [
  { value: "MENSAL", label: "Mensal" },
  { value: "TRIMESTRAL", label: "Trimestral" },
  { value: "SEMESTRAL", label: "Semestral" },
  { value: "ANUAL", label: "Anual" },
] as const;

/** A documentação só mostra SHARED; DEDICATED é presumido (confirmar no Schema). */
export const tiposInstancia = [
  { value: "SHARED", label: "Partilhada" },
  { value: "DEDICATED", label: "Dedicada" },
] as const;

export const funcionalidades = [
  { key: "pagamentoOnline", label: "Pagamento online" },
  { key: "portalEstudante", label: "Portal do estudante" },
  { key: "api", label: "Acesso à API" },
] as const;

export type Plano = {
  id: string;
  codigo: string;
  nome: string;
  descricao?: string;
  tipoInstancia: string;
  moeda: string;
  tipoPlano: string;
  /** Em cêntimos. */
  preco: number;
  taxaSetup: number;
  precoEstudanteExtra: number;
  smsIncluidosMes: number;
  comissaoOnlineBps: number;
  funcionalidades?: Record<string, boolean>;
  ordem: number;
  eliminado?: boolean;
  estudantesIncluidos: number;
  maxUtilizadoresStaff: number;
  maxCursos: number;
  armazenamentoGb: number;
  diasTrial: number;
  ativo: boolean;
  publico: boolean;
};

export type ListaPlanos = { dados: Plano[]; total: number; pagina: number; limite: number };

export function formatarPreco(centimos: number, moeda = "MZN") {
  return new Intl.NumberFormat("pt-MZ", { style: "currency", currency: moeda }).format(
    centimos / 100,
  );
}

export const tipoPlanoLabel = (value: string) =>
  tiposPlano.find((t) => t.value === value)?.label ?? value;
