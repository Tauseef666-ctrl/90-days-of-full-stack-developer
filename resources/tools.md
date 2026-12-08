# 🧰 The Full-Stack Toolbox — December 2026

> **The web moves fast.** This page is a snapshot of the tools this plan uses, with verified versions from **8 December 2026**. Before installing anything, run the version checks below. Never copy a version from a tutorial without checking what npm currently serves.

## Check versions yourself (always do this first)

```bash
# Runtime and package managers
node -v
npm -v
pnpm -v
bun -v
docker --version
psql --version

# Package versions and tags
npm view next version
npm view react version
npm view typescript version
npm view tailwindcss version
npm view prisma dist-tags
npm view @prisma/client dist-tags
npm view better-auth version
npm view zod version

# What is outdated in your project?
npm outdated
```

> **Use `dist-tags` for packages in transition.** A bare `npm view prisma version` can return a release candidate while `@prisma/client` returns the stable line. Check both packages and pin them to the same major.

---

## 1. Runtime & package managers

| Tool | Verified version | Use it for | Install |
|---|---:|---|---|
| **Node.js** | **26.14.0 LTS "Lithium"** (24.23.0 = maintenance) | JavaScript runtime; use the active LTS | [nodejs.org](https://nodejs.org/) or `nvm install 26` |
| **npm** | ships with Node | Default package manager | `npm -v` |
| **pnpm** | **12.26.0** | Faster, disk-efficient installs; recommended for monorepos | `corepack enable && corepack prepare pnpm@latest --activate` |
| **Bun** | **1.4.5** | Fast runtime, test runner, bundler; great for scripts | `curl -fsSL https://bun.sh/install \| bash` |
| **nvm** | latest | Switch Node versions per project | [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm) |
| **mise** | latest | Polyglot tool-version manager (Node, Python, etc.) | [mise.jdx.dev](https://mise.jdx.dev/) |

**Use Node 26 LTS for this course.** Next.js 16 requires Node 20.9+, but 20 and 22 are past end-of-life. Node 26 is the current active LTS.

---

## 2. Languages, frameworks & UI

| Tool | Verified version | Use it for | Notes |
|---|---:|---|---|
| **TypeScript** | **7.0.2** | Type-safe JavaScript | TS 7 is the native compiler. If a tool lags, pin 6.x/5.9 and revisit. |
| **React** | **19.3.1** | UI library | Actions, `use()`, View Transitions, Compiler support |
| **React DOM** | **19.3.1** | Web renderer | Must match React |
| **Next.js** | **16.5.1** | Full-stack React framework | Active LTS; Turbopack default; `proxy.ts` replaces `middleware.ts` |
| **Vite** | **8.4.2** | Frontend dev server/bundler | Use for standalone React/TS projects |
| **Express** | **5.3.0** | Minimal Node HTTP framework | Async errors propagate; wildcard syntax changed from v4 |
| **Hono** | **5.0.0** | Ultrafast web framework for edge/Node/Bun | Great after you know Express |
| **tRPC** | **11.36.8** | End-to-end typesafe APIs | Optional; learn REST first |
| **Tailwind CSS** | **4.3.5** | Utility-first CSS | v4 is CSS-first: `@import "tailwindcss";` + `@theme` |
| **shadcn/ui** | **4.24.1** | Copy-in accessible components | You own the code; built on Radix/Base UI |
| **Motion** | latest | Animation for React | Successor to Framer Motion |
| **GSAP** | **3.15.1** | Timeline/scroll animation | Free for most uses; check license |
| **Lucide** | **1.89.0** | Icon set | `lucide-react` |
| **Storybook** | latest | Component workshop | Optional, Weeks 7–11 |

### Create a Next.js app

```bash
pnpm create next-app@latest taskflow
# Choose: TypeScript, ESLint, Tailwind, App Router, src/ directory, import alias @/*
cd taskflow
pnpm dev
```

### Create a Vite + React + TS app

```bash
pnpm create vite@latest my-app --template react-ts
cd my-app
pnpm install
pnpm dev
```

---

## 3. Data layer

| Tool | Verified version | Use it for | Notes |
|---|---:|---|---|
| **PostgreSQL** | **19.0** current / **18.7** mature | Relational database | The course uses `postgres:18-alpine` in Docker for provider compatibility |
| **Prisma** | **7.10.1** (stable) | ORM, migrations, Studio | **`prisma@latest` currently points at 8.0.0-rc** — pin 7 |
| **@prisma/client** | **7.10.1** | Generated typed client | Must match Prisma CLI major |
| **Drizzle ORM** | **0.45.4** (1.0.0-rc on `rc`) | SQL-like TypeScript ORM | Great alternative if you prefer SQL-first |
| **pg** | **8.23.1** | PostgreSQL driver | Use with raw SQL or Drizzle |
| **postgres** | **4.2.0** | Lightweight Postgres client | Good for scripts/serverless |
| **Redis / Upstash** | Redis 8.x / `@upstash/redis` 1.41.1 | Caching, rate limits, queues | Upstash for serverless |
| **MongoDB driver** | **7.10.0** | Document database | Awareness only; course focuses on SQL |
| **Supabase JS** | **2.120.0** | Hosted Postgres + auth/storage | Optional deployment path |
| **Neon** | serverless Postgres | Branching, autoscaling | Great free tier for projects |

### Pin Prisma 7 correctly

```bash
pnpm add -D prisma@7
pnpm add @prisma/client@7
npx prisma@7 init
```

> **Why pin?** On 8 Dec 2026, `prisma@latest` resolves to `8.0.0-rc.41`, while `@prisma/client@latest` is `7.10.1`. The two majors do not work together. Prisma's own docs recommend pinning to 7 until 8 reaches GA.

### Local Postgres with Docker

```bash
docker run --name fs90-postgres \
  -e POSTGRES_PASSWORD=secret \
  -e POSTGRES_DB=fs90 \
  -p 5432:5432 \
  -v fs90_pgdata:/var/lib/postgresql/data \
  -d postgres:18-alpine
```

---

## 4. Auth, validation & security

| Tool | Verified version | Use it for | Notes |
|---|---:|---|---|
| **Better Auth** | **1.7.30** | Auth framework for TypeScript | Recommended for new projects; Auth.js is now maintained by the Better Auth team |
| **Auth.js** | 4.24.15 stable / 5 beta | Legacy NextAuth apps | Maintenance mode; use Better Auth for new work |
| **Clerk** | hosted | Fastest hosted auth | Paid per-user; good for demos |
| **Zod** | **4.6.7** | Schema validation + type inference | Zod 4 moved formats to top level, e.g. `z.email()` |
| **Helmet** | **8.3.0** | Express security headers | Use with a CSP tailored to your app |
| **argon2** | **0.45.2** | Password hashing | Prefer Argon2id; bcrypt 6.0.0 is acceptable |
| **rate-limiter-flexible** | **11.7.1** | Rate limiting | Pair with Redis in production |

**Auth rule:** authenticate in the data access layer, not only in middleware/proxy. Next.js 16's `proxy.ts` is for optimistic redirects, not authorization.

---

## 5. Testing & quality

| Tool | Verified version | Use it for |
|---|---:|---|
| **Vitest** | **5.1.2** | Unit/integration tests |
| **Testing Library React** | **16.3.3** | User-focused component tests |
| **jest-dom** | **8.0.0** | DOM matchers |
| **jsdom** | **31.0.1** | Browser-like test environment |
| **Playwright** | **1.65.2** | End-to-end browser tests |
| **MSW** | **3.0.10** | Mock network requests in tests |
| **ESLint** | **10.16.0** | Linting (flat config) |
| **Prettier** | **3.10.2** | Formatting |
| **Biome** | **2.6.10** | Fast all-in-one lint/format alternative |
| **Sentry** | **@sentry/nextjs 11.24.0** | Error tracking and performance |

```bash
# A modern test setup
pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom
pnpm add -D @playwright/test
npx playwright install
```

**Testing pyramid for this course:** many unit tests, a solid layer of integration/API tests, a few critical E2E journeys. Do not try to E2E-test everything.

---

## 6. DevOps, deployment & observability

| Tool | Verified version | Use it for |
|---|---:|---|
| **Docker Engine** | **29.10.1** | Containers |
| **Docker Compose** | v2 (bundled) | Multi-service local environments |
| **GitHub Actions** | hosted | CI/CD |
| **Vercel** | hosted | Best default for Next.js |
| **Render** | hosted | Full-stack apps, cron jobs, managed Postgres |
| **Fly.io** | hosted | Containerized apps close to users |
| **Railway** | hosted | Fast Postgres + service deploys |
| **Cloudflare Workers/Pages** | hosted | Edge compute and static hosting |
| **Sentry** | 11.24.0 | Errors, traces, release health |
| **PostHog** | hosted | Product analytics, session replay, flags |
| **Axiom / Better Stack** | hosted | Logs, uptime, on-call |
| **OpenTelemetry** | spec/SDK | Vendor-neutral traces and metrics |

```bash
# Dockerfile sanity check
docker build -t my-app .
docker run --rm -p 3000:3000 --env-file .env.production my-app

# Compose
docker compose up --build
docker compose down -v
```

---

## 7. API & database tools

| Tool | Use it for | Free? |
|---|---|---|
| [Bruno](https://www.usebruno.com/) | Git-friendly API client | Yes, open source |
| [Hoppscotch](https://hoppscotch.io/) | Browser API client | Yes |
| [Postman](https://www.postman.com/) | API collections, mocking, team workspaces | Free tier |
| [Insomnia](https://insomnia.rest/) | API client | Free tier |
| [TablePlus](https://tableplus.com/) | GUI for Postgres/MySQL/SQLite | Free tier |
| [DBeaver](https://dbeaver.io/) | Universal database GUI | Yes, open source |
| Prisma Studio | Visual Prisma data browser | Yes (`npx prisma studio`) |
| Drizzle Studio | Visual Drizzle data browser | Yes (`npx drizzle-kit studio`) |
| [pgAdmin](https://www.pgadmin.org/) | Postgres administration | Yes |
| [Redis Insight](https://redis.io/insight/) | Redis GUI | Yes |

---

## 8. Design & collaboration

| Tool | Use it for |
|---|---|
| [Figma](https://www.figma.com/) | Design files, UI inspection, handoff |
| [Excalidraw](https://excalidraw.com/) | Architecture sketches and diagrams |
| [draw.io](https://www.drawio.com/) | Precise diagrams |
| [Google Fonts](https://fonts.google.com/) | Free web fonts |
| [Fontsource](https://fontsource.org/) | Self-hosted fonts via npm |
| [Coolors](https://coolors.co/) | Color palette exploration |
| [Realtime Colors](https://realtimecolors.com/) | Preview palettes and type on a real page |
| [Unsplash](https://unsplash.com/) | Free project imagery |
| [Lucide](https://lucide.dev/) | Consistent icon set |
| [Haikei](https://haikei.app/) | SVG backgrounds and shapes |
| [Squoosh](https://squoosh.app/) | Image compression |

---

## 9. AI coding tools (use responsibly)

| Tool | Best for | Notes |
|---|---|---|
| [Claude Code](https://www.anthropic.com/claude-code) | Terminal/IDE agent for multi-file work | Strong autonomous refactoring; paid plans |
| [Cursor](https://cursor.com/) | AI-first editor | Strong daily editing and tab completion |
| [GitHub Copilot](https://github.com/features/copilot) | Inline completions and PR review | Best if your team lives in GitHub |
| [OpenAI Codex](https://openai.com/codex/) | Cloud/CLI agent | Good value on ChatGPT plans |
| [OpenCode](https://opencode.ai/) | Open-source coding agent | Model-agnostic, terminal-first |
| [Google Antigravity](https://antigravity.google/) | Agent-first IDE | Google ecosystem |
| [v0](https://v0.dev/) | Generate React/Tailwind UI | Always review generated code |
| [Bolt](https://bolt.new/) / [Lovable](https://lovable.dev/) | Prototype full apps from prompts | Great for throwaway prototypes, not for learning fundamentals |

**Read this before using any of them:** [`ai-coding.md`](ai-coding.md) and [`docs/using-ai.md`](../docs/using-ai.md).

---

## 10. The exact stack this course uses

| Layer | Choice | Install |
|---|---|---|
| Runtime | Node 26 LTS + pnpm 12 | `nvm install 26` · `corepack enable` |
| Language | TypeScript 7 | `pnpm add -D typescript` |
| UI | React 19 + Vite 8 | `pnpm create vite@latest` |
| Full stack | Next.js 16.5 | `pnpm create next-app@latest` |
| Styling | Tailwind CSS 4 | included by create-next-app |
| API | Express 5 | `pnpm add express` |
| Database | PostgreSQL 18 (Docker) | `docker run postgres:18-alpine` |
| ORM | Prisma 7 (pinned) | `pnpm add -D prisma@7 && pnpm add @prisma/client@7` |
| Auth | Better Auth 1.7 | `pnpm add better-auth` |
| Validation | Zod 4 | `pnpm add zod` |
| Server state | TanStack Query 5 | `pnpm add @tanstack/react-query` |
| Tests | Vitest 5 + Testing Library + Playwright | see §5 |
| CI/CD | GitHub Actions + Vercel/Render | see §6 |

---

## 11. Version traps to know in December 2026

These are the mistakes that cost learners hours. Read them once now, then again when you reach the relevant week.

1. **Prisma 8 is a release candidate.** `npm i prisma` may install 8 while `@prisma/client` stays on 7. Pin both to `7`.
2. **Auth.js is in maintenance; Better Auth is the successor.** New projects should start with Better Auth. Existing Auth.js apps do not need an emergency migration.
3. **Next.js 16 uses `proxy.ts`, not `middleware.ts`.** The proxy is for optimistic redirects; do authorization checks where data is read.
4. **Tailwind 4 is CSS-first.** There is no required `tailwind.config.js`; theme tokens live in CSS with `@theme`.
5. **React Compiler 1.0 memoizes automatically.** Learn the Rules of React; use `useMemo`/`useCallback` only as deliberate escape hatches.
6. **TypeScript 7 is the native compiler.** Most projects are fine; if a specific tool lags, pin TypeScript 5.9/6.x for that project and note why.
7. **Node 20 and 22 are past end-of-life.** Use Node 26 LTS. Next.js's minimum is not the same as a supported version.
8. **Express 5 propagates async errors.** You can `throw` in an async handler; still use a centralized error middleware. Wildcard route syntax changed.
9. **Zod 4 changed formats.** Prefer top-level `z.email()`, `z.url()`, `z.uuid()` over the old chained validators.
10. **ESLint 10 uses flat config.** `eslint.config.js` is the default; many old `.eslintrc` tutorials are obsolete. Biome 2 is a fast alternative.
11. **PostgreSQL 19 is current, but providers may still default to 18.** Pin the Docker image (`postgres:18-alpine`) so your local and production environments match.
12. **Docker Compose v2 uses `docker compose` (space), not `docker-compose` (hyphen).** The `version:` key is obsolete.
13. **AI-generated code is not automatically correct or secure.** Run type checks, tests, and a security review before committing anything.
14. **`npm view <pkg> version` can lie to you during a major release.** Use `npm view <pkg> dist-tags` and read the official upgrade guide.

---

## 12. Monthly maintenance routine

Once a month, spend 30 minutes on your projects:

```bash
# 1. See what is outdated
pnpm outdated

# 2. Update patch/minor versions
pnpm update

# 3. Check for security issues
pnpm audit

# 4. Run the full test suite
pnpm test
pnpm exec playwright test

# 5. Read the release notes for any major version you skipped
```

Do **not** upgrade majors during a project sprint. Pin, finish, then upgrade deliberately with tests.

---

**Back to:** [Resources](README.md) · [LEARN](../LEARN.md) · [Curriculum](../CURRICULUM.md)
