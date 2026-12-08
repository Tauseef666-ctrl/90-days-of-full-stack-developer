# Project 2 — TaskFlow

> **The main project. It evolves for nine weeks, from a vanilla JavaScript task list to a deployed, tested, containerized full-stack SaaS.** You do not restart it. You refactor it as your skills grow.

## The brief

TaskFlow is a task manager for individuals and small teams. A user can create projects, add tasks, organize them with labels, filter and search, and see what is due. Authentication is required. A paid plan unlocks unlimited projects; the free plan is capped.

The point is not the feature list. The point is that you build the **same product** at four levels of maturity:

1. **Vanilla JS** — understand state, the DOM, and persistence.
2. **React + TypeScript** — components, hooks, routing, server state.
3. **Express + PostgreSQL** — HTTP, validation, auth, SQL, migrations.
4. **Next.js + Better Auth + Stripe** — full-stack product features and deployment.

By the end, you can explain every layer because you built each one.

---

## Phase 0 — Vanilla foundation (Weeks 4–5)

**Goal:** a working task list with no framework.

### Requirements

- [ ] Add, edit, complete, and delete a task.
- [ ] Filter by all / active / completed.
- [ ] Persist tasks in `localStorage` with a versioned schema.
- [ ] Show a count of remaining tasks.
- [ ] Validate empty and very long titles.
- [ ] Keyboard accessible: add with Enter, toggle with Space, delete with a button.
- [ ] Empty state and a "clear completed" action.
- [ ] A small test suite with Vitest for the pure logic (add, toggle, filter, serialize).

### What you are learning

DOM events, state as data, rendering from state, immutability, persistence, and the pain of manual DOM updates. That pain is why React exists.

---

## Phase 1 — React + TypeScript (Weeks 6–7)

**Goal:** rebuild TaskFlow as a typed React app with routing and server-state patterns.

### Requirements

- [ ] Projects and tasks, with a typed data model.
- [ ] React Router with routes for `/`, `/projects/:id`, `/tasks/:id`, and a 404.
- [ ] TanStack Query for data fetching, caching, mutations, and invalidation.
- [ ] Optimistic updates for toggling a task and reordering.
- [ ] Forms with Zod validation and accessible error messages.
- [ ] Search, filter, and sort.
- [ ] Loading, empty, error, and success states for every data view.
- [ ] A theme toggle with `prefers-color-scheme` and persisted choice.
- [ ] Component tests with Testing Library and MSW.
- [ ] One Playwright journey: create a project, add a task, complete it, reload, and see it persisted.

### Data model (client-side first)

```ts
type TaskStatus = "todo" | "in_progress" | "done";
type Priority = "low" | "medium" | "high";

interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  createdAt: string;
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  labelIds: string[];
  createdAt: string;
  updatedAt: string;
}
```

---

## Phase 2 — Express + PostgreSQL (Weeks 8–9)

**Goal:** a real API with persistence, auth, validation, and tests.

### API contract

| Method | Path | Purpose | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Create an account | Public |
| `POST` | `/api/auth/login` | Start a session | Public |
| `POST` | `/api/auth/logout` | End the session | Required |
| `GET` | `/api/me` | Current user | Required |
| `GET` | `/api/projects` | List the user's projects | Required |
| `POST` | `/api/projects` | Create a project | Required |
| `GET` | `/api/projects/:id` | Get one project | Owner |
| `PATCH` | `/api/projects/:id` | Update a project | Owner |
| `DELETE` | `/api/projects/:id` | Delete a project and its tasks | Owner |
| `GET` | `/api/projects/:id/tasks` | List tasks, with filters | Owner |
| `POST` | `/api/projects/:id/tasks` | Create a task | Owner |
| `PATCH` | `/api/tasks/:id` | Update a task | Owner |
| `DELETE` | `/api/tasks/:id` | Delete a task | Owner |
| `GET` | `/api/tasks` | Search/filter/paginate across projects | Required |
| `GET` | `/api/labels` | List labels | Required |
| `POST` | `/api/labels` | Create a label | Required |
| `DELETE` | `/api/labels/:id` | Delete a label | Owner |
| `GET` | `/api/health` | Liveness/readiness | Public |

### Requirements

- [ ] PostgreSQL schema with foreign keys, constraints, and indexes.
- [ ] Prisma 7 (pinned) with migrations and a seed script.
- [ ] Zod validation on every request body, params, and query.
- [ ] Password hashing with Argon2id; sessions in httpOnly, secure, sameSite cookies.
- [ ] Authorization checks on every project/task query (no IDOR).
- [ ] Centralized error handling with a consistent error shape.
- [ ] Pagination, filtering, search, and sorting.
- [ ] Rate limiting on auth endpoints.
- [ ] Security headers (Helmet) and a restrictive CORS policy.
- [ ] Structured request logging with request IDs.
- [ ] Integration tests with Supertest and a disposable test database.
- [ ] A committed Bruno/Hoppscotch collection and an OpenAPI sketch.

### Error shape

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title must be between 1 and 200 characters.",
    "details": [{ "path": "title", "message": "Too short" }],
    "requestId": "req_01J..."
  }
}
```

### Schema sketch

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  projects  Project[]
  labels    Label[]
  createdAt DateTime @default(now())
}

model Project {
  id          String   @id @default(cuid())
  name        String
  description String?
  color       String   @default("#6366f1")
  ownerId     String
  owner       User     @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  tasks       Task[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([ownerId])
}

model Task {
  id          String    @id @default(cuid())
  title       String
  description String?
  status      String    @default("todo")
  priority    String    @default("medium")
  dueDate     DateTime?
  projectId   String
  project     Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  labels      Label[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([projectId, status])
  @@index([dueDate])
}

model Label {
  id      String @id @default(cuid())
  name    String
  color   String
  ownerId String
  owner   User   @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  tasks   Task[]

  @@unique([ownerId, name])
}
```

---

## Phase 3 — Next.js product (Week 10)

**Goal:** the same product, now with server rendering, Better Auth, and payments.

### Requirements

- [ ] Next.js 16 App Router: layouts, Server Components, streaming with Suspense.
- [ ] Server Actions for mutations, with Zod validation and `revalidatePath`/`revalidateTag`.
- [ ] Route Handlers for the Stripe webhook and a public health endpoint.
- [ ] Better Auth: email/password, session cookies, protected routes, and a `proxy.ts` optimistic redirect.
- [ ] Server-side authorization on every read and write. The proxy is not authorization.
- [ ] Dashboard with stats, recent activity, and upcoming tasks.
- [ ] Optimistic UI with `useOptimistic` or TanStack Query.
- [ ] Stripe Checkout in test mode, a webhook that updates the subscription, and a billing page.
- [ ] Free plan cap enforced **on the server**.
- [ ] Error boundaries, `not-found.tsx`, and loading skeletons.
- [ ] Metadata, OG image, sitemap, and `robots.txt`.
- [ ] Deployed with environment variables set in the host, not in the repo.

---

## Phase 4 — Production (Weeks 11–12)

**Goal:** make it something you would trust with a stranger's data.

### Requirements

- [ ] Unit tests for pure logic and validation.
- [ ] Integration tests for API routes with a real test database.
- [ ] Playwright E2E for signup → create project → create task → complete → logout → login.
- [ ] OWASP Top 10 review with fixes documented.
- [ ] Security headers and a Content Security Policy.
- [ ] Dependency audit and a plan for updates.
- [ ] ESLint 10 flat config, Prettier or Biome, strict TypeScript, no `any` without a comment.
- [ ] Dockerfile with a multi-stage build and a non-root user.
- [ ] `docker compose up` runs app + Postgres + Redis.
- [ ] GitHub Actions: install, lint, typecheck, test, build, and deploy on `main`.
- [ ] Sentry (or an equivalent) with release tracking.
- [ ] Structured logs, a health check, and an uptime monitor.
- [ ] A runbook: how to deploy, roll back, rotate secrets, and restore a backup.
- [ ] A 3-minute demo video.

---

## Acceptance criteria (final)

A reviewer can:

1. Sign up, log in, and log out.
2. Create a project and a task.
3. Edit, complete, filter, and delete a task.
4. Search across tasks and see paginated results.
5. See an empty state, a loading state, and a friendly error state.
6. Use the app on a 375 px viewport with a keyboard only.
7. Hit the free-plan cap and see an upgrade path.
8. Complete a Stripe test payment and see the plan change.
9. Open the repo and run it locally from the README in under 10 minutes.
10. See green checks in CI and a live URL that works.

## Stretch goals

- Team workspaces with invitations and roles (`owner`, `admin`, `member`).
- Comments and @mentions.
- Recurring tasks.
- Calendar view.
- Email reminders with Resend and a cron job.
- Audit log.
- Public share links with expiring tokens.
- Import/export (CSV, JSON).
- AI task breakdown (with cost controls and evals).

Pick **one** stretch goal after the core is deployed and tested. Not five.

## Common mistakes

1. **Restarting the project each phase.** Evolve the same repo; the refactor is the lesson.
2. **Building the UI before the data model.** Sketch the schema and API first.
3. **Auth in the UI only.** Every server read and write must check ownership.
4. **Skipping pagination.** It is much harder to add later.
5. **Testing everything E2E.** Test the critical journeys; unit-test the logic.
6. **Adding Stripe before auth and persistence work.** Payments amplify existing bugs.
7. **No seed data.** Reviewers need a way to see the app with realistic content.

---

**Back to:** [Projects](README.md) · [Rubric](rubric.md) · [Week 6](../weeks/week-06.md) · [Week 10](../weeks/week-10.md)
