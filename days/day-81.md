---
day: 81
week: 12
phase: "Production"
title: "Deployment: production, domains, and rollbacks"
estimated_time: "2–3 h"
---

# Day 81 — Deployment: production, domains, and rollbacks

> **Today's outcome:** A production deployment with environment variables, release migrations, and a tested rollback.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Deploying is a skill. Doing it repeatably, with a rollback plan, is what separates a hobby from engineering.

## Learn (45–60 min)

- [Vercel deployments](https://vercel.com/docs/deployments/overview)
- [Render docs](https://render.com/docs)
- [Fly.io docs](https://fly.io/docs/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Deploy the app and database to your chosen host; set environment variables in the dashboard.
2. Run migrations as a release step, before the new version serves traffic.
3. Add a custom domain and verify HTTPS, redirects, and cookies in production.
4. Write a smoke-test checklist: health, signup, login, create, pay (test), logout.
5. Practice a rollback: deploy a bad commit, roll back, and verify recovery.

## Deliverable

A production URL, a smoke-test checklist, and a tested rollback.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Which environment variables are build-time and which are runtime?
2. Why should migrations run once per release?
3. How do you roll back a bad deployment?

## Common pitfalls

- Do not run `prisma migrate deploy` on every request or in the app's startup path. Run it once in the release phase.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add preview deployments for pull requests and a checklist for reviewing them.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 80](day-80.md) · [Week 12](../weeks/week-12.md) · [Day 82 →](day-82.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
