---
day: 43
week: 7
phase: "Frontend"
title: "Routing with React Router"
estimated_time: "2–3 h"
---

# Day 43 — Routing with React Router

> **Today's outcome:** A multi-page app shell with nested routes, params, a 404, and URL-driven state.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Real apps have URLs. Routing is how the browser, the back button, and shareable links keep working.

## Learn (45–60 min)

- [React Router docs](https://reactrouter.com/start/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Install React Router and create routes for `/`, `/projects`, `/projects/:id`, and `*` (404).
2. Build a layout route with a shared nav and an `Outlet`.
3. Read `useParams` and `useSearchParams`; put filters and search in the URL.
4. Add a protected route that redirects unauthenticated users.
5. Test deep links by refreshing on `/projects/123` in production mode.

## Deliverable

A routed app with URL-driven filters and a working 404 page.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between client-side and server-side routing?
2. Why is URL state better than hidden component state for filters?
3. What does an `Outlet` render?

## Common pitfalls

- Do not use `<a href>` for internal navigation; it triggers a full page reload. Use `Link` or `NavLink`.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add route-level code splitting with `lazy` and a suspense fallback.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 42](day-42.md) · [Week 7](../weeks/week-07.md) · [Day 44 →](day-44.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
