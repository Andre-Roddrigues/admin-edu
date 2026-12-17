/**
 * Tipos de utilizador que podem ser registados.
 * CONFIRMAR: os `value` têm de ser iguais aos que a API aceita.
 * Super Admin fica de fora de propósito (o registo é público).
 */
export const registerRoles = [
  { value: "SCHOOL_ADMIN", label: "Administrador de escola" },
  { value: "TEACHER", label: "Professor" },
  { value: "STUDENT", label: "Aluno" },
  { value: "GUARDIAN", label: "Encarregado de educação" },
] as const;

const allLabels: Record<string, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Administrador",
  SCHOOL_ADMIN: "Administrador de escola",
  ...Object.fromEntries(registerRoles.map((r) => [r.value, r.label])),
};

export function roleLabel(role?: string) {
  return role ? (allLabels[role] ?? role) : undefined;
}
