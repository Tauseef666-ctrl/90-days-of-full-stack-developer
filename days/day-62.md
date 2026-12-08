---
day: 62
week: 9
phase: "Backend"
title: "MongoDB and Redis: knowing the alternatives"
estimated_time: "2–3 h"
---

# Day 62 — MongoDB and Redis: knowing the alternatives

> **Today's outcome:** A document-modeling exercise and a Redis cache with a measured hit rate.

[Week 9 overview](../weeks/week-09.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

You will meet NoSQL and caching in every backend job. Knowing when not to use them is as important as knowing how.

## Learn (45–60 min)

- [MongoDB manual](https://www.mongodb.com/docs/manual/)
- [Redis docs](https://redis.io/docs/latest/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Model a blog post with comments in MongoDB; compare it with a relational model.
2. Run MongoDB in Docker and practice insert, find, update, and an aggregation.
3. Cache a slow query result in Redis with a 60-second TTL; measure the response time.
4. Implement a Redis-backed rate limiter and compare it with in-memory limiting.
5. Write a decision table: relational, document, key-value, and when each fits.

## Deliverable

A Mongo modeling note and a Redis cache with before/after timings.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When is a document database a better fit than PostgreSQL?
2. What is cache invalidation, and why is it hard?
3. What happens to Redis data on restart if persistence is disabled?

## Common pitfalls

- Do not add a cache before you have a measured slow query. Caching without invalidation creates stale-data bugs.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a Redis pub/sub channel and a second process that receives the message.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 61](day-61.md) · [Week 9](../weeks/week-09.md) · [Day 63 →](day-63.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
