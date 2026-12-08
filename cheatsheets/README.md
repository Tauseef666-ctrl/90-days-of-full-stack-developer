# Cheatsheets 📌

Fast, accurate references for every tool in the 90-day plan — keep them open in a second window while you build.

These are **lookup tables, not tutorials**. Each sheet assumes you have seen the concept once and need the exact command, prop, clause order, or config key. Skim the sheet before the relevant day, then return to it while coding.

## Index

### Foundations

| Sheet | Use it when you need to… | Covers |
|---|---|---|
| [Git](git.md) | save, branch, undo, or recover work | staging, commits, branches, merge vs rebase, reflog, conflicts |
| [Terminal](terminal.md) | find a file, kill a port, or script a task | navigation, search, pipes, permissions, processes, SSH |
| [HTML](html.md) | structure a page or build an accessible form | semantics, forms, media, metadata, ARIA basics |
| [CSS](css.md) | lay out a page or fix a stubborn style | cascade, Flexbox, Grid, container queries, Tailwind 4 |
| [JavaScript](javascript.md) | recall an array method or async pattern | types, arrays, closures, promises, fetch, event loop |
| [TypeScript](typescript.md) | type a function or fix a compiler error | unions, generics, utility types, narrowing, tsconfig |

### Frontend

| Sheet | Use it when you need to… | Covers |
|---|---|---|
| [React](react.md) | manage state, effects, or forms | hooks, composition, Actions, Suspense, performance |
| [Next.js](nextjs.md) | add a route, fetch data, or mutate it | App Router files, Server Components, Server Actions, `proxy.ts` |

### Backend & data

| Sheet | Use it when you need to… | Covers |
|---|---|---|
| [Node & Express](node-express.md) | build or debug an API | ESM, middleware, routing, errors, validation, shutdown |
| [SQL](sql.md) | write a query or read a plan | joins, aggregates, indexes, transactions, `EXPLAIN` |
| [HTTP](http.md) | choose a status code or debug a request | methods, headers, caching, CORS, cookies |

### Quality & operations

| Sheet | Use it when you need to… | Covers |
|---|---|---|
| [Testing](testing.md) | write a unit, API, or browser test | Vitest, Testing Library, MSW, Playwright, CI |
| [Docker](docker.md) | containerize or compose a service | Dockerfiles, multi-stage builds, Compose v2, volumes |
| [Security](security.md) | harden auth, input, or headers | OWASP, sessions, CSRF, XSS, CSP, secrets |

## How to use them

- **Search, don't read.** `Ctrl+F` for the symptom (`CORS`, `status 409`, `hydration`) and read the surrounding rows.
- **Copy the shape, not the values.** Every snippet is a template; rename variables and check the types.
- **Follow one official link per topic.** The sheets deliberately keep links few so you build the habit of reading primary docs.
- **Update your own copy.** When you learn a version-specific detail, add one line here and commit it. A cheatsheet you edited is a cheatsheet you remember.

## Version baseline (December 2026)

TypeScript 7 · React 19.3 · Next.js 16.5 (App Router) · Tailwind CSS 4.3 · Node.js 26 LTS · Express 5 · PostgreSQL 18 · Prisma 7 (pinned) · Better Auth 1.7 · Zod 4 · Vitest 5 · Playwright 1.65 · ESLint 10 (flat config) · Docker Compose v2.

Where behaviour is version-sensitive, the sheet says so. Before installing, verify what npm currently serves:

```bash
npm view <package> dist-tags
npm outdated
```

If your project pins an older major, **check the docs for your version** — a command that works in Express 5 may fail in Express 4, and vice versa.

## Official docs

- [MDN Web Docs](https://developer.mozilla.org/) — HTML, CSS, JavaScript, HTTP
- [react.dev](https://react.dev/) · [nextjs.org/docs](https://nextjs.org/docs)
- [nodejs.org/docs](https://nodejs.org/docs/latest/api/) · [expressjs.com](https://expressjs.com/)
- [postgresql.org/docs](https://www.postgresql.org/docs/) · [prisma.io/docs](https://www.prisma.io/docs)
- [tailwindcss.com/docs](https://tailwindcss.com/docs) · [zod.dev](https://zod.dev/) · [better-auth.com/docs](https://www.better-auth.com/docs)
- [vitest.dev](https://vitest.dev/) · [playwright.dev](https://playwright.dev/) · [docs.docker.com](https://docs.docker.com/)

---

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
