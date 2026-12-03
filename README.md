# FIT.AI — Front-end

Front-end web da aplicação FIT.AI (Next.js 16, React 19, TypeScript, Tailwind CSS,
shadcn/ui, better-auth, Orval e Vercel AI SDK). Consome a API `bootcamp-treinos-api`.

## Pré-requisitos

- Node.js 24.x e pnpm 10/11
- PostgreSQL 16 (Docker) e API rodando em `http://localhost:8080`
- Credenciais Google OAuth configuradas no backend
- Chave de IA (OpenAI ou Gemini) configurada no backend para a rota `/ai`

## Configuração

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Variáveis de ambiente:

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL da API (padrão `http://localhost:8080`) |
| `NEXT_PUBLIC_BASE_URL` | URL do front, usada como `callbackURL` do login |

Acesse `http://localhost:3000`.

## Rotas

| Rota | Descrição |
|---|---|
| `/auth` | Login com Google |
| `/` | Home: treino do dia, streak e consistência semanal |
| `/workout-plans/[id]` | Plano de treino com os 7 dias |
| `/workout-plans/[id]/days/[dayId]` | Exercícios do dia e iniciar/concluir treino |
| `/stats` | Heatmap de 3 meses e métricas |
| `/profile` | Dados do usuário e sair da conta |
| `/onboarding` | Chat inicial para quem não tem dados/plano ativo |

O chat é um widget global montado no layout. Seu estado vive na URL via `nuqs`
(`?chatOpen=true&initialMessage=...`).

## API tipada

As funções em `app/_lib/api/fetch-generated/index.ts` seguem o contrato da API e
usam o mutator `customFetch` (`credentials: "include"`) para enviar o cookie de
sessão. Sempre que o backend mudar (e estiver acessível):

```bash
pnpm generate:api
```

> O arquivo gerado atualmente reflete o contrato descrito no roteiro, incluindo
> `activeWorkoutPlanId` e `todayWorkoutDay` opcionais na home.

## Cache Components

O projeto usa `cacheComponents: true`. Todo acesso a `headers()`, `cookies()` ou
dados não cacheados acontece dentro do limite `<Suspense>` fornecido por
`app/loading.tsx`. Nunca faça verificação de sessão no middleware.

## Qualidade

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Regras para agentes de IA em `.claude/rules/`; especificações de telas em `tasks/`.
