---
day: 59
week: 9
phase: "Backend"
title: "Schema design and normalization"
estimated_time: "2–3 h"
---

# Day 59 — Schema design and normalization

> **Today's outcome:** A normalized TaskFlow schema with constraints, relationships, and an ERD.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Schema mistakes are expensive. A good schema makes correct code easy and incorrect code hard.

## Learn (45–60 min)

- [PostgreSQL DDL](https://www.postgresql.org/docs/current/ddl.html)
- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [Excalidraw](https://excalidraw.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Draw the ERD for users, projects, tasks, labels, and task_labels.
2. Write `schema.sql` with primary keys, foreign keys, `NOT NULL`, `UNIQUE`, and `CHECK` constraints.
3. Choose `ON DELETE CASCADE` or `RESTRICT` per relationship and justify each.
4. Normalize to 3NF, then identify one place where denormalization might be justified later.
5. Create the schema in Postgres and insert seed data that satisfies every constraint.

## Deliverable

A `schema.sql`, an ERD image, and a short design rationale.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What does third normal form require?
2. When would you use `ON DELETE CASCADE`?
3. Why is storing a comma-separated list of label IDs a bad design?

## Common pitfalls

- Do not use a join table only when you remember to. Many-to-many relationships need one from the start.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add soft deletes with `deleted_at` and write the queries that exclude deleted rows.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 58](day-58.md) · [Week 9](../weeks/week-09.md) · [Day 60 →](day-60.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
