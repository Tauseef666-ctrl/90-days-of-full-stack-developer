---
day: 56
week: 8
phase: "Backend"
title: "Project day: production-style REST API"
estimated_time: "2–3 h"
---

# Day 56 — Project day: production-style REST API

> **Today's outcome:** A deployed Express API with auth, CRUD, validation, tests, and documentation.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is the backend proof. It will become the API behind TaskFlow before you move it into Next.js.

## Learn (45–60 min)

- [Express docs](https://expressjs.com/)
- [Supertest](https://github.com/ladjs/supertest)
- [Render docs](https://render.com/docs)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Finish the TaskFlow API: auth, projects, tasks, labels, filters, and pagination.
2. Write integration tests with Supertest for auth, ownership, validation, and one failure path.
3. Add a `.env.example`, a README with setup steps, and a Bruno/Hoppscotch collection.
4. Deploy to Render or Fly.io with a managed Postgres or a Dockerized database.
5. Complete the Week 8 review and update `PROGRESS.md`.

## Deliverable

A live API, a passing integration suite, a request collection, and a Week 8 review.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Can another user read or modify your tasks?
2. Do all errors have the same shape?
3. Can someone run the API from the README in under 10 minutes?

## Common pitfalls

- Do not test against your development database. Use a separate test database and reset it between runs.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add OpenAPI docs and a `/docs` route, then use them to generate the request collection.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 55](day-55.md) · [Week 8](../weeks/week-08.md) · [Day 57 →](day-57.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
