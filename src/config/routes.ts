/**
 * Todas as rotas da aplicação num só sítio.
 * Nunca escreva um caminho "à mão" nos componentes: importe daqui.
 */

/** Páginas do painel (o que aparece no browser). */
export const routes = {
  home: "/",
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  escolas: "/escolas",
  planos: "/planos",
  utilizadores: "/utilizadores",
  turmas: "/turmas",
  relatorios: "/relatorios",
  financas: "/financas",
  definicoes: "/definicoes",
} as const;

/** Rotas internas do Next.js: o browser fala com estas e elas falam com a API. */
export const internalApi = {
  login: "/api/auth/login",
  register: "/api/auth/register",
  logout: "/api/auth/logout",
  planos: "/api/planos",
} as const;

/**
 * Endpoints da API externa (relativos a API_URL, ver .env.example).
 * CONFIRMAR na documentação da API: register e logout são presumidos.
 * ("plataform" está escrito assim de propósito, como no código original.)
 */
export const apiRoutes = {
  auth: {
    login: "/api/v1/plataform/auth/login",
    register: "/api/v1/plataform/auth/register",
    logout: "/api/v1/plataform/auth/logout",
  },
  planos: "/api/v1/plataform/planos",
} as const;

/** Páginas acessíveis sem sessão iniciada. Tudo o resto exige login. */
export const publicRoutes: readonly string[] = [routes.login, routes.register];
