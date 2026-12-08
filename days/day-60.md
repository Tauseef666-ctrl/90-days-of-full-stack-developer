---
day: 60
week: 9
phase: "Backend"
title: "Indexes, query plans, and transactions"
estimated_time: "2–3 h"
---

# Day 60 — Indexes, query plans, and transactions

> **Today's outcome:** A measured performance improvement and a transaction that rolls back cleanly.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Indexes and transactions are where database knowledge becomes visible in production behavior.

## Learn (45–60 min)

- [Use The Index, Luke](https://use-the-index-luke.com/)
- [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [Postgres Explain Visualizer](https://explain.dalibo.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Run `EXPLAIN ANALYZE` on a slow query over at least 10,000 seeded rows.
2. Add an index that matches the query's filter and sort; re-run the plan and compare.
3. Create a composite index and test column order with two queries.
4. Open a transaction, update two tables, force an error, and verify the rollback.
5. Write a short report: query, plan before, plan after, and the trade-off.

## Deliverable

A performance report with before/after plans and a transaction demo.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a sequential scan and an index scan?
2. Why does column order matter in a composite index?
3. What does `ROLLBACK` undo?

## Common pitfalls

- Do not index every column. Indexes slow down writes and consume storage; measure before adding.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a partial index for incomplete tasks and prove it is used.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 59](day-59.md) · [Week 9](../weeks/week-09.md) · [Day 61 →](day-61.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
