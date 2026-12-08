# 📅 Curriculum — All 90 Days

> **One page, the whole plan.** Each day links to a page with resources, a build task, a deliverable, self-check questions, and pitfalls. The sequence is deliberate: do not skip the foundations to reach React faster.

## How to use this page

1. Read the week overview before you start the week.
2. Open the day page on the day. Do the learn block, then the build block.
3. Answer the self-check questions without looking.
4. Commit and write your daily note.
5. On the seventh day, ship the weekly deliverable and complete the review.

**Time:** 2–3 hours on learning days, 3–4 on project days. **Total:** ~200–270 hours.

## The 13 weeks

| Week | Theme | Days | Deliverable |
|---:|---|---:|---|
| [1](weeks/week-01.md) | Web foundations & developer setup | 1–7 | Semantic profile page + Git repo |
| [2](weeks/week-02.md) | HTML, CSS & responsive layout | 8–14 | Responsive landing page |
| [3](weeks/week-03.md) | Modern CSS, design systems & UI craft | 15–21 | Design system + rebuilt landing page |
| [4](weeks/week-04.md) | JavaScript fundamentals | 22–28 | Interactive quiz app |
| [5](weeks/week-05.md) | Browser APIs, async JavaScript & testing | 29–35 | API-powered dashboard |
| [6](weeks/week-06.md) | TypeScript & React foundations | 36–42 | React task manager |
| [7](weeks/week-07.md) | React ecosystem & production patterns | 43–49 | Movie/recipe explorer |
| [8](weeks/week-08.md) | Node.js, Express & API design | 50–56 | Production-style REST API |
| [9](weeks/week-09.md) | Databases, SQL & data modeling | 57–63 | API + PostgreSQL |
| [10](weeks/week-10.md) | Full-stack Next.js & product features | 64–70 | Full-stack SaaS MVP |
| [11](weeks/week-11.md) | Testing, security & code quality | 71–77 | Hardened, tested MVP |
| [12](weeks/week-12.md) | Docker, CI/CD & deployment | 78–84 | Deployed app with a pipeline |
| [13](weeks/week-13.md) | Capstone, portfolio & career | 85–90 | Capstone + portfolio + interview prep |

## Day-by-day

### Week 1 — Web foundations & developer setup

**1–7 · Foundations · Deliverable: Semantic profile page + Git repo**

| Day | Topic | Outcome |
|---:|---|---|
| [1](days/day-01.md) | How the web works & your first page | You can explain the request/response cycle and have a valid HTML page running on a local server. |
| [2](days/day-02.md) | Set up a professional developer environment | Node, Git, VS Code, and browser DevTools are installed and verified, and your shell is comfortable. |
| [3](days/day-03.md) | Semantic HTML and document structure | A profile page skeleton with correct landmarks, headings, and real content. |
| [4](days/day-04.md) | Git, GitHub, and your first real commits | A public GitHub repo with a README and at least three meaningful commits. |
| [5](days/day-05.md) | Links, images, lists, and file paths | A profile page with working navigation, optimized images, and correct relative paths. |
| [6](days/day-06.md) | Accessibility foundations | A keyboard-navigable profile page with a documented accessibility audit and fixes. |
| [7](days/day-07.md) | Project day: ship the profile page | A deployed, accessible profile page and a completed Week 1 review. |

### Week 2 — HTML, CSS & responsive layout

**8–14 · Foundations · Deliverable: Responsive landing page**

| Day | Topic | Outcome |
|---:|---|---|
| [8](days/day-08.md) | Forms part 1: inputs and labels | An accessible contact form with correct input types, labels, and native validation. |
| [9](days/day-09.md) | Forms part 2: groups, errors, and choices | A complete form with fieldsets, radio groups, checkboxes, and accessible error messages. |
| [10](days/day-10.md) | CSS fundamentals: cascade, specificity, box model | A styled profile page you can debug with DevTools instead of guessing. |
| [11](days/day-11.md) | Typography, spacing, and visual rhythm | A readable page with a deliberate type scale, line length, and spacing system. |
| [12](days/day-12.md) | Flexbox: one-dimensional layout | A responsive navigation bar and card row built with Flexbox. |
| [13](days/day-13.md) | CSS Grid: two-dimensional layout | A page layout built with `grid-template-areas` that rearranges cleanly on mobile. |
| [14](days/day-14.md) | Project day: responsive landing page | A deployed landing page built mobile-first and tested at three viewport widths. |

### Week 3 — Modern CSS, design systems & UI craft

**15–21 · Foundations · Deliverable: Design system + rebuilt landing page**

| Day | Topic | Outcome |
|---:|---|---|
| [15](days/day-15.md) | Fluid responsive design and container queries | A layout that adapts to its container, not just the viewport, with fluid type and spacing. |
| [16](days/day-16.md) | Modern CSS: custom properties, nesting, and :has() | A stylesheet refactored to use design tokens, nesting, and relational selectors. |
| [17](days/day-17.md) | Motion: transitions, keyframes, and restraint | Polished hover, focus, and loading animations that respect reduced-motion preferences. |
| [18](days/day-18.md) | Design tokens and a small design system | A documented token system for color, type, spacing, radius, and shadow. |
| [19](days/day-19.md) | Tailwind CSS 4: utility-first styling | A page rebuilt with Tailwind 4 using CSS-first theme tokens and responsive variants. |
| [20](days/day-20.md) | Web performance and image strategy | A Lighthouse mobile score of 95+ with optimized images, fonts, and loading behavior. |
| [21](days/day-21.md) | Project day: design system rebuild | A portfolio or landing page rebuilt on your token system, documented and deployed. |

### Week 4 — JavaScript fundamentals

**22–28 · Frontend · Deliverable: Interactive quiz app**

| Day | Topic | Outcome |
|---:|---|---|
| [22](days/day-22.md) | JavaScript fundamentals: values, types, and operators | A set of runnable exercises covering variables, types, coercion, and operators. |
| [23](days/day-23.md) | Control flow, functions, scope, and closures | Eight function exercises and a working closure-based counter. |
| [24](days/day-24.md) | Arrays and objects: map, filter, reduce | A data-transformation exercise set using immutable array methods. |
| [25](days/day-25.md) | The DOM: selection, events, and rendering | An interactive task list that adds, completes, and removes items from the DOM. |
| [26](days/day-26.md) | Forms, validation, and localStorage | A persisted task app that survives a page reload and handles bad stored data. |
| [27](days/day-27.md) | Errors, debugging, and DevTools | A debugging log from a deliberately broken app, plus a fixed version. |
| [28](days/day-28.md) | Project day: ship the quiz app | A deployed quiz app with scoring, a timer, keyboard support, and edge-case handling. |

### Week 5 — Browser APIs, async JavaScript & testing

**29–35 · Frontend · Deliverable: API-powered dashboard**

| Day | Topic | Outcome |
|---:|---|---|
| [29](days/day-29.md) | Modules, npm, and Vite | The quiz app split into ES modules and built with Vite. |
| [30](days/day-30.md) | Async JavaScript: promises and the event loop | A set of async exercises and a loading UI that handles success and failure. |
| [31](days/day-31.md) | Fetch, HTTP, and REST | A page that fetches real data and renders loading, error, and success states. |
| [32](days/day-32.md) | APIs in practice: auth, pagination, and rate limits | A paginated search UI that handles API keys, errors, and rate limits correctly. |
| [33](days/day-33.md) | Browser storage and caching | A written storage decision matrix and an implementation using the right store. |
| [34](days/day-34.md) | Testing with Vitest | A unit test suite for pure logic with mocked network calls and a coverage report. |
| [35](days/day-35.md) | Project day: API dashboard | A deployed dashboard with search, pagination, loading/error/empty states, and tests. |

### Week 6 — TypeScript & React foundations

**36–42 · Frontend · Deliverable: React task manager**

| Day | Topic | Outcome |
|---:|---|---|
| [36](days/day-36.md) | TypeScript fundamentals | Your JavaScript utilities converted to strict TypeScript with meaningful types. |
| [37](days/day-37.md) | Generics, utility types, and type-safe APIs | A typed API layer with generics, utility types, and runtime validation at the boundary. |
| [38](days/day-38.md) | React fundamentals: components and JSX | A React + TypeScript app with typed components, props, and lists. |
| [39](days/day-39.md) | State, events, and controlled forms | An interactive React task list with add, toggle, delete, and filter. |
| [40](days/day-40.md) | Effects, refs, and the Rules of React | A data-fetching component with correct cleanup and a written list of effects you removed. |
| [41](days/day-41.md) | Composition, custom hooks, and context | A small hooks library and a themed layout built with composition instead of prop drilling. |
| [42](days/day-42.md) | Project day: typed React task manager | A deployed React + TypeScript task manager with projects, filters, persistence, and keyboard support. |

### Week 7 — React ecosystem & production patterns

**43–49 · Frontend · Deliverable: Movie/recipe explorer**

| Day | Topic | Outcome |
|---:|---|---|
| [43](days/day-43.md) | Routing with React Router | A multi-page app shell with nested routes, params, a 404, and URL-driven state. |
| [44](days/day-44.md) | Server state with TanStack Query | A CRUD UI with cached queries, mutations, invalidation, and optimistic updates. |
| [45](days/day-45.md) | Choosing a state management approach | A written state architecture decision and one refactor using the right tool. |
| [46](days/day-46.md) | Forms and validation with React Hook Form + Zod | A typed, accessible form with schema validation and server-error handling. |
| [47](days/day-47.md) | Styling and accessible components with shadcn/ui | A polished dashboard shell with theme tokens, accessible primitives, and dark mode. |
| [48](days/day-48.md) | Testing React with Testing Library and MSW | A component test suite that queries by role and mocks the network at the boundary. |
| [49](days/day-49.md) | Project day: routed explorer app | A deployed movie or recipe explorer with search, detail routes, favorites, and tests. |

### Week 8 — Node.js, Express & API design

**50–56 · Backend · Deliverable: Production-style REST API**

| Day | Topic | Outcome |
|---:|---|---|
| [50](days/day-50.md) | The Node.js runtime | A small CLI that reads and writes JSON, accepts arguments, and exits with useful codes. |
| [51](days/day-51.md) | HTTP and Express 5 fundamentals | A working Express API with routes, params, query strings, JSON bodies, and status codes. |
| [52](days/day-52.md) | REST API design | A written API contract with resources, pagination, filtering, errors, and versioning. |
| [53](days/day-53.md) | Middleware, validation, and error handling | An API where every input is validated and every error has the same shape. |
| [54](days/day-54.md) | Authentication and authorization | A secure register/login/logout flow with hashed passwords, sessions, and ownership checks. |
| [55](days/day-55.md) | Uploads, email, rate limits, and hardening | An API with safe file uploads, transactional email, rate limiting, and security headers. |
| [56](days/day-56.md) | Project day: production-style REST API | A deployed Express API with auth, CRUD, validation, tests, and documentation. |

### Week 9 — Databases, SQL & data modeling

**57–63 · Backend · Deliverable: API + PostgreSQL**

| Day | Topic | Outcome |
|---:|---|---|
| [57](days/day-57.md) | SQL fundamentals | A working database with tables, inserts, selects, filters, updates, and deletes. |
| [58](days/day-58.md) | Joins, aggregation, and subqueries | Ten correct queries using joins, `GROUP BY`, `HAVING`, and a subquery. |
| [59](days/day-59.md) | Schema design and normalization | A normalized TaskFlow schema with constraints, relationships, and an ERD. |
| [60](days/day-60.md) | Indexes, query plans, and transactions | A measured performance improvement and a transaction that rolls back cleanly. |
| [61](days/day-61.md) | Prisma 7: schema, migrations, and queries | A typed data layer with migrations, relations, seed data, and a transaction. |
| [62](days/day-62.md) | MongoDB and Redis: knowing the alternatives | A document-modeling exercise and a Redis cache with a measured hit rate. |
| [63](days/day-63.md) | Project day: API + PostgreSQL | The Express API backed by PostgreSQL and Prisma, with migrations, pagination, and integration tests. |

### Week 10 — Full-stack Next.js & product features

**64–70 · Full stack · Deliverable: Full-stack SaaS MVP**

| Day | Topic | Outcome |
|---:|---|---|
| [64](days/day-64.md) | Next.js 16 App Router foundations | A Next.js app with layouts, pages, links, images, fonts, metadata, and error boundaries. |
| [65](days/day-65.md) | Server Components, streaming, and caching | A dashboard that fetches on the server, streams with Suspense, and revalidates correctly. |
| [66](days/day-66.md) | Route handlers and Server Actions | Mutations that run on the server with validation, revalidation, and progressive enhancement. |
| [67](days/day-67.md) | Authentication with Better Auth | Signup, login, logout, sessions, protected routes, and server-side authorization. |
| [68](days/day-68.md) | Product features: dashboard, search, and optimistic UI | A TaskFlow dashboard with stats, CRUD, URL-driven search, pagination, and optimistic updates. |
| [69](days/day-69.md) | Payments with Stripe | A test-mode checkout, a verified webhook, and a server-enforced plan limit. |
| [70](days/day-70.md) | Project day: deploy the SaaS MVP | TaskFlow live on a public URL with auth, a database, and a working test payment. |

### Week 11 — Testing, security & code quality

**71–77 · Production · Deliverable: Hardened, tested MVP**

| Day | Topic | Outcome |
|---:|---|---|
| [71](days/day-71.md) | Testing strategy: what to test and what not to | A written test plan with confidence goals, coverage targets, and a CI time budget. |
| [72](days/day-72.md) | Integration tests with a real database | An isolated integration suite that tests auth, ownership, validation, and database behavior. |
| [73](days/day-73.md) | End-to-end tests with Playwright | A critical user journey that passes locally and in CI, with traces on failure. |
| [74](days/day-74.md) | The OWASP Top 10 in your own app | A threat model and three real vulnerabilities found and fixed in TaskFlow. |
| [75](days/day-75.md) | Authorization, secrets, and security headers | A permission matrix, a Content Security Policy, and a secret-rotation plan. |
| [76](days/day-76.md) | Code quality: lint, format, and strict types | A clean lint and typecheck, a formatting standard, and a review checklist the whole repo follows. |
| [77](days/day-77.md) | Project day: harden TaskFlow | A tested, secure, accessible TaskFlow with green CI and a documented security review. |

### Week 12 — Docker, CI/CD & deployment

**78–84 · Production · Deliverable: Deployed app with a pipeline**

| Day | Topic | Outcome |
|---:|---|---|
| [78](days/day-78.md) | Docker fundamentals | A multi-stage Dockerfile that builds and runs the app as a non-root user. |
| [79](days/day-79.md) | Docker Compose: the whole stack | A one-command local environment with the app, PostgreSQL, and Redis. |
| [80](days/day-80.md) | GitHub Actions: a real CI pipeline | A CI workflow that installs, lints, typechecks, tests, builds, and caches dependencies. |
| [81](days/day-81.md) | Deployment: production, domains, and rollbacks | A production deployment with environment variables, release migrations, and a tested rollback. |
| [82](days/day-82.md) | Observability: logs, errors, and alerts | Structured logs, error tracking, a health check, and one meaningful alert. |
| [83](days/day-83.md) | Performance and caching under load | A measured performance report with database, cache, and frontend improvements. |
| [84](days/day-84.md) | Project day: ship with a pipeline | TaskFlow deployed automatically from `main`, with a runbook and a passing smoke test. |

### Week 13 — Capstone, portfolio & career

**85–90 · Career · Deliverable: Capstone + portfolio + interview prep**

| Day | Topic | Outcome |
|---:|---|---|
| [85](days/day-85.md) | Capstone: scope, spec, and architecture | A one-page spec, an ERD, wireframes, and a deployed hello-world skeleton. |
| [86](days/day-86.md) | Capstone sprint 1: auth and the spine | A deployed app where a user can sign up and create the core resource. |
| [87](days/day-87.md) | Capstone sprint 2: the differentiator | The feature that makes the product worth using, with validation and real states. |
| [88](days/day-88.md) | Capstone sprint 3: quality and security | A feature-complete, tested, accessible app that works on a phone. |
| [89](days/day-89.md) | Portfolio, resume, and demo | An updated portfolio, a one-page resume, a 3-minute demo, and a case study. |
| [90](days/day-90.md) | Interview prep and the next 90 days | A recorded mock interview, 20 practiced questions, and a written plan for the next 90 days. |

## The weekly rhythm

| Day | Focus |
|---|---|
| Days 1–6 | Learn the concept and build a small piece of the weekly project |
| Day 7 | Ship the deliverable, deploy it, write the README, review the week |
| Every day | Commit, write a note, answer the self-check |

## Study load

| Day type | Time | What it looks like |
|---|---:|---|
| Learning day | 2–2.5 h | 45–60 min learn, 60–90 min build, 15 min note and review |
| Project day | 3–4 h | Finish, deploy, document, review |
| Review day | 1–1.5 h | Rebuild a weak exercise, quiz yourself, plan |
| Rest | 0 h | One evening off per week is allowed and recommended |

## Prerequisites

None. You need a computer, internet, and 2–3 focused hours a day. If you already know HTML/CSS, you can move faster through Weeks 1–3, but do the project days — they are where the gaps show up.

## What you need installed

- Node.js 26 LTS via `nvm`
- Git and a GitHub account
- VS Code (or your editor of choice)
- Docker Desktop or Docker Engine (from Week 9)
- A modern browser with DevTools

Full setup: [Day 2](days/day-02.md) and [`resources/tools.md`](resources/tools.md).

## The rules

1. **Build more than you watch.** 25% input, 75% output.
2. **One primary resource at a time.**
3. **Ship on the seventh day, even if it is ugly.**
4. **Ask after 20–30 minutes of real attempts.**
5. **Never commit code you cannot explain.**
6. **Missing a day is fine. Quitting is the only failure.**

## After Day 90

The plan ends; the practice does not. Read [ROADMAP.md](ROADMAP.md#after-day-90-the-next-90-days) for the next 90 days, and use [interview/](interview/) to prepare for the job.

---

**Back to:** [README](README.md) · [Roadmap](ROADMAP.md) · [Day 1](days/day-01.md)
