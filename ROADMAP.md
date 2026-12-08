# 🗺️ Roadmap

> **90 days is a launchpad, not a finish line.** This page shows the whole journey, what depends on what, and where to go after Day 90.

## The one-screen map

```mermaid
flowchart TD
    A["Weeks 1–3<br/>Web foundations<br/>HTML · CSS · Git · A11y"] --> B["Weeks 4–5<br/>JavaScript<br/>DOM · async · APIs · testing"]
    B --> C["Weeks 6–7<br/>TypeScript + React<br/>components · hooks · routing · data"]
    C --> D["Weeks 8–9<br/>Backend<br/>Node · Express · SQL · PostgreSQL"]
    D --> E["Week 10<br/>Full stack<br/>Next.js · Better Auth · Stripe"]
    E --> F["Weeks 11–12<br/>Production<br/>tests · security · Docker · CI/CD"]
    F --> G["Week 13<br/>Capstone<br/>portfolio · resume · interviews"]

    style A fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style B fill:#dcfce7,stroke:#16a34a,color:#14532d
    style C fill:#fef9c3,stroke:#ca8a04,color:#713f12
    style D fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    style E fill:#fce7f3,stroke:#db2777,color:#831843
    style F fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    style G fill:#ccfbf1,stroke:#0d9488,color:#134e4a
```

## Why this order

| Phase | What it gives you | What it unlocks |
|---|---|---|
| **Weeks 1–3** | The browser platform, layout, accessibility, Git | Every UI you will ever build |
| **Weeks 4–5** | The language of the web + how to talk to APIs | React, Node, and every framework |
| **Weeks 6–7** | Typed, component-driven UI | Complex frontends that stay maintainable |
| **Weeks 8–9** | HTTP, APIs, relational data | Real applications with users and persistence |
| **Week 10** | End-to-end product features | A deployable SaaS MVP |
| **Weeks 11–12** | Confidence to ship safely | Tests, security, containers, CI/CD, monitoring |
| **Week 13** | Proof + storytelling | Interviews, portfolio, job applications |

> **Do not skip the foundations to reach React faster.** The most common failure mode is copying React tutorials without understanding JavaScript, then freezing when something breaks. The order is the shortcut.

## Skills you will be able to demonstrate

By Day 90, you should be able to check every box below **without following a tutorial**:

### Frontend
- [ ] Build a responsive, accessible page from a Figma design.
- [ ] Explain the box model, cascade, specificity, Flexbox, Grid, and container queries.
- [ ] Write modern JavaScript with modules, closures, promises, and `async/await`.
- [ ] Build a React app with typed props, state, forms, routing, and server-state management.
- [ ] Diagnose a re-render or hydration problem instead of guessing.

### Backend
- [ ] Design a REST API with correct status codes, validation, and error shapes.
- [ ] Model relational data and write joins, aggregations, and transactions in SQL.
- [ ] Implement authentication, authorization, and password hashing safely.
- [ ] Add pagination, filtering, search, and file uploads.
- [ ] Explain the N+1 query problem and fix it.

### Full stack
- [ ] Connect a typed frontend to a real database through a server layer.
- [ ] Build server-rendered pages and mutations with Next.js.
- [ ] Handle loading, empty, error, and optimistic states.
- [ ] Add payments or a third-party API without leaking secrets.

### Production
- [ ] Write unit, integration, and end-to-end tests that catch real regressions.
- [ ] Identify and fix the OWASP Top 10 in your own code.
- [ ] Containerize an app and run it with Docker Compose.
- [ ] Build a CI pipeline that lints, type-checks, tests, and deploys.
- [ ] Deploy to a public URL with environment variables, logs, and error tracking.

### Career
- [ ] Explain any line of your projects in an interview.
- [ ] Write a one-page resume and a project README that a recruiter understands.
- [ ] Answer 100+ JavaScript, React, and backend interview questions.
- [ ] Solve common interview patterns and talk through a small system design.

## Weekly outcomes

| Week | Days | Outcome (the thing that exists at the end) |
|---:|---|---|
| 1 | 1–7 | A semantic "About Me" page, committed to a public repo |
| 2 | 8–14 | A responsive landing page built from a real design |
| 3 | 15–21 | A small design system + a polished portfolio v1 |
| 4 | 22–28 | An interactive quiz app with score, timer, and accessibility |
| 5 | 29–35 | An API-powered dashboard with loading/error/empty states |
| 6 | 36–42 | A typed React task manager with persistence |
| 7 | 43–49 | A routed, data-driven explorer app with tests |
| 8 | 50–56 | A production-style Express REST API with auth |
| 9 | 57–63 | The same API backed by PostgreSQL + Prisma |
| 10 | 64–70 | TaskFlow: a full-stack Next.js app with auth and payments |
| 11 | 71–77 | A tested, hardened app with security headers and CI checks |
| 12 | 78–84 | A Dockerized app deployed automatically from `main` |
| 13 | 85–90 | A capstone, portfolio, resume, and interview preparation |

## Dependencies (what must be solid before moving on)

```mermaid
flowchart LR
    HTML --> CSS --> RESP[Responsive layout]
    JS --> DOM --> REACT
    JS --> ASYNC[Async + fetch] --> REACT
    REACT --> NEXT
    HTTP --> EXPRESS
    SQL --> PRISMA --> NEXT
    NEXT --> AUTH --> SECURITY
    TEST --> CI --> DEPLOY
    DOCKER --> DEPLOY
```

If you feel lost in a later week, return to the upstream box. You do not need to restart the plan — you need to repair one dependency.

## Study load

| Day type | Time | Example |
|---|---|---|
| Learning day | 2–2.5 h | Read/watch one resource, build a small exercise, write notes |
| Project day (every 7th) | 3–4 h | Ship the weekly deliverable, write a README, review |
| Review day | 1–1.5 h | Re-do a weak exercise, quiz yourself, update `PROGRESS.md` |
| Rest | 0 h | One evening off per week is allowed; consistency beats intensity |

**If you fall behind:** do not compress two days into one. Move the schedule by a day and keep the sequence. The day numbers are labels, not deadlines.

## After Day 90: the next 90 days

Pick **one** specialization and go deeper. Breadth got you hired; depth gets you promoted.

### Frontend specialist
- Advanced React: Suspense, transitions, React Compiler, performance profiling.
- Design systems: tokens, Storybook, Radix/Base UI, accessibility audits.
- Animation: Motion, GSAP, View Transitions.
- Next 90 days: rebuild a complex dashboard, contribute to an open-source UI library, learn WebGL/Three.js.

### Backend specialist
- System design: caching, queues, rate limiting, consistency, observability.
- Databases: indexing, query plans, replication, partitioning.
- Architecture: monoliths, modular monoliths, event-driven systems.
- Next 90 days: read *Designing Data-Intensive Applications* (2nd ed.), build a queue-backed service, learn Kubernetes basics.

### Full-stack product engineer
- Multi-tenant SaaS, billing, admin roles, audit logs, background jobs.
- AI features: embeddings, RAG, streaming, evals, cost control.
- Next 90 days: launch a real product with 10 users, then iterate on feedback.

### Interview track (run in parallel from Week 11)
- 2–3 algorithm problems per week (NeetCode 150).
- 1 system design mock every two weeks.
- 1 behavioral story per week using STAR.
- See [`interview/`](interview/).

## What "done" means

You are done with the 90 days when:

1. All three projects are deployed and linked from your portfolio.
2. Each project README explains the problem, stack, architecture, trade-offs, and what you learned.
3. `PROGRESS.md` is complete and your learning log has at least 90 entries.
4. You can explain your code without reading it line by line.
5. You have applied to at least 10 roles or published your work publicly.

**Not** when you have watched every video. Watching is not the goal. Shipping is.

---

**Next:** read [`CURRICULUM.md`](CURRICULUM.md), then open [`days/day-01.md`](days/day-01.md).
