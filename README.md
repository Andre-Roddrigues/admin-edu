# EduAdmin — Super Admin Dashboard

Next.js 14 (App Router) + Tailwind CSS + shadcn/ui.

## Começar

```bash
npm install
npm run dev
```

Abra http://localhost:3000 — a raiz redirecciona para `/dashboard`.
Páginas de autenticação: `/login` e `/register` (ligadas à API; sem sessão, o painel redirecciona para `/login`).

## Estrutura

```
src/
├─ app/
│  ├─ (auth)/            login e register (layout centrado)
│  ├─ (dashboard)/       área autenticada (sidebar + topbar + barra inferior no telemóvel)
│  │  ├─ dashboard/
│  │  └─ escolas, utilizadores, turmas, relatorios, financas, definicoes
│  ├─ layout.tsx         layout raiz (fonte Inter)
│  └─ globals.css        tema shadcn (zinc)
├─ components/
│  ├─ ui/                componentes shadcn (button, input, label, card, badge, avatar, table, dialog)
│  ├─ layout/            sidebar, mobile-nav, topbar, logo
│  ├─ dashboard/         stat-card, users-chart, recent-schools, page-header
│  └─ auth/              login-form, register-form
├─ config/
│  ├─ routes.ts          TODAS as rotas (páginas, internas e da API)
│  ├─ roles.ts           tipos de utilizador do registo
│  └─ navigation.ts      links da sidebar e da barra inferior
├─ lib/auth/             sessão, cookies e contrato da API
├─ lib/planos.ts, escolas.ts   tipos, listas de valores e formatação
├─ lib/client.ts         send(): chamadas do browser às rotas /api
├─ lib/permissions.ts    esconde botões por papel (a API decide)
├─ middleware.ts         protege as páginas
├─ data/mock.ts          dados fictícios
└─ lib/utils.ts          cn()
```

## Adicionar um link novo

1. Acrescente a rota em `src/config/routes.ts`.
2. Acrescente um item em `src/config/navigation.ts`.
3. Crie `src/app/(dashboard)/<rota>/page.tsx`.

A sidebar (desktop) actualiza sozinha. Para aparecer também na barra inferior
do telemóvel, defina `mobileLabel` no item (use poucos: o ideal são 5 separadores).

## Adicionar mais componentes shadcn

```bash
npx shadcn@latest add dialog table dropdown-menu
```

O `components.json` já está configurado.

## Planos e escolas

- `/planos`: criar, editar, apagar, restaurar (Super Admin) e histórico.
- `/escolas`: criar (com logótipo), editar, mudar estado, apagar e histórico.
- O que Admin vs. Super Admin apagam depende da API (soft vs. hard); os textos de confirmação reflectem isso.

## API e autenticação

Copie `.env.example` para `.env.local` (`API_URL`, por omissão `https://api.unitec.co.mz`).

O browser chama `/api/auth/*`; o servidor Next.js chama a API e guarda o token num
cookie `httpOnly`. Assim não há problemas de CORS e o JavaScript da página não lê o token.

**A confirmar com a documentação da API:**

- endpoints de registo e logout (`src/config/routes.ts`);
- campos enviados e devolvidos (`src/lib/auth/contract.ts`);
- valores dos tipos de utilizador (`src/config/roles.ts`);
- se o registo exige permissões de administrador (a API tem de as validar).

Ainda não há renovação automática do token: quando expira, é preciso voltar a entrar.
