---
day: 35
week: 5
phase: "Frontend"
title: "Project day: API dashboard"
estimated_time: "2–3 h"
---

# Day 35 — Project day: API dashboard

> **Today's outcome:** A deployed dashboard with search, pagination, loading/error/empty states, and tests.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is the week's proof that you can turn a real API into a usable product.

## Learn (45–60 min)

- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [web.dev — Learn Performance](https://web.dev/learn/performance)
- [Vitest guide](https://vitest.dev/guide/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a dashboard using a public API: search, filter, pagination, and a detail view.
2. Handle loading, empty, error, and rate-limit states explicitly.
3. Add tests for the data transformation and one fetch failure path.
4. Run Lighthouse and fix the biggest issue.
5. Deploy, write the README, and complete the Week 5 review.

## Deliverable

A live API dashboard, a test suite, and a Week 5 review.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What happens when the API is down?
2. Can you use the dashboard on a phone?
3. Which part of the data flow is tested?

## Common pitfalls

- Do not ship a spinner that never ends. Every request needs a timeout or an error path.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a chart or a map and make it accessible with a text summary or table alternative.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 34](day-34.md) · [Week 5](../weeks/week-05.md) · [Day 36 →](day-36.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
