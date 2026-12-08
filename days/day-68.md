---
day: 68
week: 10
phase: "Full stack"
title: "Product features: dashboard, search, and optimistic UI"
estimated_time: "2–3 h"
---

# Day 68 — Product features: dashboard, search, and optimistic UI

> **Today's outcome:** A TaskFlow dashboard with stats, CRUD, URL-driven search, pagination, and optimistic updates.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is where the app becomes a product: the data is real, the flows are complete, and the states are handled.

## Learn (45–60 min)

- [Next.js App Router docs](https://nextjs.org/docs/app)
- [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview)
- [web.dev — Learn Accessibility](https://web.dev/learn/accessibility)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a dashboard with task counts, upcoming due dates, and recent activity.
2. Add create, edit, complete, and delete flows with Server Actions and optimistic UI.
3. Put search, filter, and pagination in the URL and query the database accordingly.
4. Add loading skeletons, empty states, and error boundaries for every data view.
5. Test the entire flow on a 375 px viewport with the keyboard.

## Deliverable

A feature-complete TaskFlow dashboard that works end to end.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Is filtering done in SQL or after loading all rows?
2. Does every mutation check ownership on the server?
3. Do loading, empty, and error states all exist?

## Common pitfalls

- Do not fetch all tasks and filter in the browser. It works in development and fails at 10,000 rows.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a command palette with keyboard shortcuts for creating a task and navigating.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 67](day-67.md) · [Week 10](../weeks/week-10.md) · [Day 69 →](day-69.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
