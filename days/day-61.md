---
day: 61
week: 9
phase: "Backend"
title: "Prisma 7: schema, migrations, and queries"
estimated_time: "2–3 h"
---

# Day 61 — Prisma 7: schema, migrations, and queries

> **Today's outcome:** A typed data layer with migrations, relations, seed data, and a transaction.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Prisma is the bridge between TypeScript and PostgreSQL. Used well, it removes boilerplate without hiding SQL.

## Learn (45–60 min)

- [Prisma docs](https://www.prisma.io/docs)
- [Prisma schema reference](https://www.prisma.io/docs/orm/prisma-schema)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Install the stable line explicitly: `npm i -D prisma@7` and `npm i @prisma/client@7`.
2. Model users, projects, tasks, and labels; run `npx prisma migrate dev --name init`.
3. Write a seed script with realistic data and run it twice to prove it is idempotent.
4. Query with `select` and `include`; log the SQL and inspect one query.
5. Use `prisma.$transaction` for an operation that updates two tables.

## Deliverable

A Prisma schema, a migration, an idempotent seed, and a typed query module.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between `migrate dev` and `db push`?
2. When would you use `select` instead of `include`?
3. What is the N+1 problem, and how do you spot it?

## Common pitfalls

- `npm i prisma` may install the Prisma 8 release candidate while `@prisma/client` stays on 7. Pin both to the same major.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `prisma/seed.ts` script with factories and a `db:reset` npm script.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 60](day-60.md) · [Week 9](../weeks/week-09.md) · [Day 62 →](day-62.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
