---
week: 12
phase: "Production"
theme: "Docker, CI/CD & deployment"
days: "78–84"
deliverable: "Deployed app with a pipeline"
---

# Week 12 — Docker, CI/CD & deployment

> **Goal:** Ship TaskFlow with containers, an automated pipeline, monitoring, and a rollback plan.

**Days:** 78–84 · **Phase:** Production · **Deliverable:** Deployed app with a pipeline

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Write a multi-stage Dockerfile and run it as a non-root user.
- Run the full stack with Docker Compose.
- Build a CI pipeline that gates merges on real checks.
- Deploy with release migrations and a tested rollback.
- Add logs, error tracking, a health check, and one meaningful alert.
- Measure performance under load and fix the biggest bottleneck.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [78](../days/day-78.md) | Docker fundamentals | A multi-stage Dockerfile that builds and runs the app as a non-root user. |
| [79](../days/day-79.md) | Docker Compose: the whole stack | A one-command local environment with the app, PostgreSQL, and Redis. |
| [80](../days/day-80.md) | GitHub Actions: a real CI pipeline | A CI workflow that installs, lints, typechecks, tests, builds, and caches dependencies. |
| [81](../days/day-81.md) | Deployment: production, domains, and rollbacks | A production deployment with environment variables, release migrations, and a tested rollback. |
| [82](../days/day-82.md) | Observability: logs, errors, and alerts | Structured logs, error tracking, a health check, and one meaningful alert. |
| [83](../days/day-83.md) | Performance and caching under load | A measured performance report with database, cache, and frontend improvements. |
| [84](../days/day-84.md) | Project day: ship with a pipeline | TaskFlow deployed automatically from `main`, with a runbook and a passing smoke test. |

## Weekly deliverable

**Deployed app with a pipeline.** By the end of Day 84, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [Docker get started](https://docs.docker.com/get-started/)
- [Docker Compose docs](https://docs.docker.com/compose/)
- [GitHub Actions docs](https://docs.github.com/en/actions)
- [Sentry docs](https://docs.sentry.io/)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. What is the difference between an image and a container?
2. How do services find each other in Compose?
3. Which checks should block a production deploy?
4. What is your rollback procedure, step by step?

## Checklist

- [ ] `docker compose up` starts the full stack from a clean clone.
- [ ] CI runs lint, typecheck, tests, and build on every PR.
- [ ] `main` deploys automatically after CI passes.
- [ ] A smoke test runs against the deployed URL.
- [ ] The runbook covers deploy, rollback, secrets, and restore.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 11](week-11.md) · [Curriculum](../CURRICULUM.md) · [Week 13 →](week-13.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
