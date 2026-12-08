---
day: 66
week: 10
phase: "Full stack"
title: "Route handlers and Server Actions"
estimated_time: "2–3 h"
---

# Day 66 — Route handlers and Server Actions

> **Today's outcome:** Mutations that run on the server with validation, revalidation, and progressive enhancement.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Server Actions remove a layer of client-side fetch code, but they do not remove the need for validation, authorization, or error handling.

## Learn (45–60 min)

- [Next.js route handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Next.js Server Actions and mutations](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Zod docs](https://zod.dev/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add a `GET /api/health` route handler that checks the database connection.
2. Write a Server Action to create a task, validate it with Zod, and check the session.
3. Call `revalidatePath('/dashboard')` after the mutation and verify the list updates.
4. Build a form with `useActionState` that shows field errors and a pending state.
5. Test the form with JavaScript disabled to confirm progressive enhancement.

## Deliverable

A working Server Action with validation, auth, revalidation, and a pending state.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When should you use a route handler instead of a Server Action?
2. Why must every Server Action check authorization?
3. What does `revalidatePath` actually invalidate?

## Common pitfalls

- A Server Action is a public HTTP endpoint. Treat every call as untrusted, even if the UI only shows it to logged-in users.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add an optimistic update with `useOptimistic` and roll back on a simulated failure.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 65](day-65.md) · [Week 10](../weeks/week-10.md) · [Day 67 →](day-67.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
