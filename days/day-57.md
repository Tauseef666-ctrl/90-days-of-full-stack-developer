---
day: 57
week: 9
phase: "Backend"
title: "SQL fundamentals"
estimated_time: "2–3 h"
---

# Day 57 — SQL fundamentals

> **Today's outcome:** A working database with tables, inserts, selects, filters, updates, and deletes.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

SQL is the language of data. ORMs are convenient, but you cannot debug what you cannot query.

## Learn (45–60 min)

- [SQLBolt](https://sqlbolt.com/)
- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Start PostgreSQL with Docker: `docker run --name fs90-pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres:18-alpine`.
2. Create a `tasks` table with an id, title, status, priority, and timestamps.
3. Insert 10 rows, then practice `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, and `OFFSET`.
4. Update and delete rows with a `WHERE` clause. Run a `SELECT` first to verify the target.
5. Complete SQLBolt lessons 1–6.

## Deliverable

A `practice.sql` file with 15 queries and their outputs.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is a primary key?
2. How does SQL treat `NULL` in comparisons?
3. Why is `DELETE` without `WHERE` dangerous?

## Common pitfalls

- Always run the `SELECT` version of an `UPDATE` or `DELETE` first. A missing `WHERE` can wipe a table.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `CHECK` constraint on status and prove that an invalid insert fails.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 56](day-56.md) · [Week 9](../weeks/week-09.md) · [Day 58 →](day-58.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
