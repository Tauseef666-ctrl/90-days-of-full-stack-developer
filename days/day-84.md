---
day: 84
week: 12
phase: "Production"
title: "Project day: ship with a pipeline"
estimated_time: "2–3 h"
---

# Day 84 — Project day: ship with a pipeline

> **Today's outcome:** TaskFlow deployed automatically from `main`, with a runbook and a passing smoke test.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is the full loop: commit, CI, deploy, verify, monitor, roll back. That is professional delivery.

## Learn (45–60 min)

- [GitHub Actions docs](https://docs.github.com/en/actions)
- [Docker get started](https://docs.docker.com/get-started/)
- [Sentry docs](https://docs.sentry.io/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add a deploy job that runs only on `main` after CI passes.
2. Run migrations in the deploy job, then a smoke test against the live URL.
3. Write `docs/runbook.md`: deploy, rollback, rotate secrets, restore a backup, respond to an alert.
4. Test a backup and restore of the database.
5. Record the 3-minute demo and complete the Week 12 review.

## Deliverable

Automated deployment, a runbook, a tested backup/restore, and a demo.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Can you deploy a one-line change without touching a dashboard?
2. Can you restore the database from a backup?
3. Does a failed smoke test stop the release?

## Common pitfalls

- Do not deploy on every push without checks. Gate production on CI and a smoke test.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a blue/green or canary deploy and measure the rollback time.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 83](day-83.md) · [Week 12](../weeks/week-12.md) · [Day 85 →](day-85.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
