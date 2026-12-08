---
day: 49
week: 7
phase: "Frontend"
title: "Project day: routed explorer app"
estimated_time: "2–3 h"
---

# Day 49 — Project day: routed explorer app

> **Today's outcome:** A deployed movie or recipe explorer with search, detail routes, favorites, and tests.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This project combines routing, server state, forms, styling, and testing into one realistic frontend.

## Learn (45–60 min)

- [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview)
- [React Router docs](https://reactrouter.com/start/)
- [Vercel deployments](https://vercel.com/docs/deployments/overview)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build an explorer using a public API: search, result grid, detail route, and favorites.
2. Put search and filters in the URL so links are shareable.
3. Add loading, empty, error, and rate-limit states.
4. Write tests for the search form, the results list, and one failure path.
5. Deploy, write the README, and complete the Week 7 review.

## Deliverable

A live explorer app, a test suite, and a Week 7 review.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Does refreshing a detail route work in production?
2. Is the API key exposed in the client bundle?
3. What happens when the API returns no results?

## Common pitfalls

- Do not hide an API key in client code. If the API requires a secret, proxy it through your server.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add infinite scroll and preserve the scroll position when navigating back.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 48](day-48.md) · [Week 7](../weeks/week-07.md) · [Day 50 →](day-50.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
