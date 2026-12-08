---
day: 63
week: 9
phase: "Backend"
title: "Project day: API + PostgreSQL"
estimated_time: "2–3 h"
---

# Day 63 — Project day: API + PostgreSQL

> **Today's outcome:** The Express API backed by PostgreSQL and Prisma, with migrations, pagination, and integration tests.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is the week's proof: the API survives a restart because the data is real.

## Learn (45–60 min)

- [Prisma docs](https://www.prisma.io/docs)
- [Supertest](https://github.com/ladjs/supertest)
- [Render docs](https://render.com/docs)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Replace the in-memory store with Prisma queries and run migrations on a fresh database.
2. Add pagination, search, filtering, and sorting at the database level, not in JavaScript.
3. Seed a test database and run the integration suite against it.
4. Deploy with a managed Postgres and run migrations as part of the release.
5. Complete the Week 9 review and update the API README.

## Deliverable

A deployed, database-backed API with tests, migrations, and seed data.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Are queries filtered and paginated in SQL, or after loading every row?
2. Does the app start on a fresh database with one migration command?
3. Did you check for N+1 queries in the list endpoints?

## Common pitfalls

- Do not run migrations automatically on every request. Run them once per release, before the new version serves traffic.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `GET /stats` endpoint using a SQL aggregate and cache it in Redis for 30 seconds.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 62](day-62.md) · [Week 9](../weeks/week-09.md) · [Day 64 →](day-64.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
