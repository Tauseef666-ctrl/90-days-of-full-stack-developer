---
week: 9
phase: "Backend"
theme: "Databases, SQL & data modeling"
days: "57–63"
deliverable: "API + PostgreSQL"
---

# Week 9 — Databases, SQL & data modeling

> **Goal:** Move from in-memory data to a real relational database you can query, explain, and debug.

**Days:** 57–63 · **Phase:** Backend · **Deliverable:** API + PostgreSQL

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Write SQL for filtering, joins, aggregation, and subqueries.
- Design a normalized schema with constraints and intentional indexes.
- Read an `EXPLAIN ANALYZE` plan and reason about a query.
- Use transactions and Prisma migrations safely.
- Know when a document store or a cache is the right tool.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [57](../days/day-57.md) | SQL fundamentals | A working database with tables, inserts, selects, filters, updates, and deletes. |
| [58](../days/day-58.md) | Joins, aggregation, and subqueries | Ten correct queries using joins, `GROUP BY`, `HAVING`, and a subquery. |
| [59](../days/day-59.md) | Schema design and normalization | A normalized TaskFlow schema with constraints, relationships, and an ERD. |
| [60](../days/day-60.md) | Indexes, query plans, and transactions | A measured performance improvement and a transaction that rolls back cleanly. |
| [61](../days/day-61.md) | Prisma 7: schema, migrations, and queries | A typed data layer with migrations, relations, seed data, and a transaction. |
| [62](../days/day-62.md) | MongoDB and Redis: knowing the alternatives | A document-modeling exercise and a Redis cache with a measured hit rate. |
| [63](../days/day-63.md) | Project day: API + PostgreSQL | The Express API backed by PostgreSQL and Prisma, with migrations, pagination, and integration tests. |

## Weekly deliverable

**API + PostgreSQL.** By the end of Day 63, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [SQLBolt](https://sqlbolt.com/)
- [PostgreSQL Exercises](https://pgexercises.com/)
- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [Use The Index, Luke](https://use-the-index-luke.com/)
- [Prisma docs](https://www.prisma.io/docs)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. What is the difference between an inner join and a left join?
2. What does third normal form require?
3. Why does column order matter in a composite index?
4. What is the N+1 query problem, and how do you detect it?

## Checklist

- [ ] The schema has foreign keys, `NOT NULL`, and `CHECK` constraints.
- [ ] Migrations run cleanly on a fresh database.
- [ ] The seed script is idempotent.
- [ ] List endpoints paginate and filter in SQL, not in JavaScript.
- [ ] Integration tests run against an isolated test database.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 8](week-08.md) · [Curriculum](../CURRICULUM.md) · [Week 10 →](week-10.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
