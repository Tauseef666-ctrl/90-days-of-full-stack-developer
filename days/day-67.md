---
day: 67
week: 10
phase: "Full stack"
title: "Authentication with Better Auth"
estimated_time: "2–3 h"
---

# Day 67 — Authentication with Better Auth

> **Today's outcome:** Signup, login, logout, sessions, protected routes, and server-side authorization.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Auth is the gate to every product feature. Better Auth is the current default for new TypeScript projects.

## Learn (45–60 min)

- [Better Auth docs](https://www.better-auth.com/docs)
- [Next.js authentication guide](https://nextjs.org/docs/app/building-your-application/authentication)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Install Better Auth and configure the database adapter and email/password provider.
2. Run the migration and build signup, login, and logout pages with accessible forms.
3. Read the session on the server and protect the dashboard layout.
4. Add a `proxy.ts` optimistic redirect for logged-out users, then verify authorization again where data is read.
5. Add a sign-out button that invalidates the session and redirects.

## Deliverable

A working auth flow with protected routes and server-side session checks.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Where is the session stored, and how is it validated?
2. Why is the proxy not sufficient for authorization?
3. What happens to the session when the user logs out?

## Common pitfalls

- Do not trust `proxy.ts` alone. Next.js 16's proxy is for optimistic redirects; authorization must happen at the data layer.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add GitHub OAuth and account linking, then test both providers.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 66](day-66.md) · [Week 10](../weeks/week-10.md) · [Day 68 →](day-68.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
