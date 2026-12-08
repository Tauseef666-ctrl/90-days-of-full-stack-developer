---
day: 83
week: 12
phase: "Production"
title: "Performance and caching under load"
estimated_time: "2–3 h"
---

# Day 83 — Performance and caching under load

> **Today's outcome:** A measured performance report with database, cache, and frontend improvements.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Performance work without measurement is superstition. Measure, fix the biggest bottleneck, measure again.

## Learn (45–60 min)

- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [Redis docs](https://redis.io/docs/latest/)
- [k6 load testing](https://k6.io/docs/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Run Lighthouse on the production URL and record LCP, INP, and CLS.
2. Find the slowest database query and add or adjust an index; measure the plan.
3. Cache one expensive, non-personalized query in Redis for 30–60 seconds.
4. Add a CDN cache header for static assets and verify the `cache-control` response.
5. Run a k6 smoke load test at 50 virtual users and record p95 latency and error rate.

## Deliverable

A before/after performance report with metrics and bottleneck analysis.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is a p95 latency, and why is an average misleading?
2. Why must you never cache a personalized page publicly?
3. Which is usually faster to fix: a query or a render? Measure.

## Common pitfalls

- Do not cache authenticated responses in a shared cache. You will leak one user's data to another.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a connection pool and compare database latency under the same load test.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 82](day-82.md) · [Week 12](../weeks/week-12.md) · [Day 84 →](day-84.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
