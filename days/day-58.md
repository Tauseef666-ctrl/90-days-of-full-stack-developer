---
day: 58
week: 9
phase: "Backend"
title: "Joins, aggregation, and subqueries"
estimated_time: "2–3 h"
---

# Day 58 — Joins, aggregation, and subqueries

> **Today's outcome:** Ten correct queries using joins, `GROUP BY`, `HAVING`, and a subquery.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Relational data is the point of a relational database. Joins are how you turn normalized tables back into useful answers.

## Learn (45–60 min)

- [PostgreSQL Exercises](https://pgexercises.com/)
- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create `users`, `projects`, and `tasks` with foreign keys.
2. Write an inner join to list tasks with their project name and owner email.
3. Write a left join to list every project, including those with zero tasks.
4. Use `GROUP BY` and `COUNT` to get tasks per project; filter groups with `HAVING`.
5. Write a subquery for users with more than three completed tasks.

## Deliverable

Ten queries with a one-line explanation of what each answers.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between an inner join and a left join?
2. Why does `COUNT(column)` differ from `COUNT(*)`?
3. When do you use `HAVING` instead of `WHERE`?

## Common pitfalls

- Joining two one-to-many tables can duplicate rows and inflate aggregates. Aggregate in a subquery or use `DISTINCT` deliberately.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a window function that ranks projects by completed task count.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 57](day-57.md) · [Week 9](../weeks/week-09.md) · [Day 59 →](day-59.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
