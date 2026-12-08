---
day: 79
week: 12
phase: "Production"
title: "Docker Compose: the whole stack"
estimated_time: "2–3 h"
---

# Day 79 — Docker Compose: the whole stack

> **Today's outcome:** A one-command local environment with the app, PostgreSQL, and Redis.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Every developer on the team should be able to run the stack without installing databases by hand.

## Learn (45–60 min)

- [Docker Compose docs](https://docs.docker.com/compose/)
- [Docker get started](https://docs.docker.com/get-started/)
- [Redis docs](https://redis.io/docs/latest/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write `compose.yml` with `app`, `db`, and `redis` services.
2. Add healthchecks and `depends_on: condition: service_healthy`.
3. Use named volumes for Postgres data and a bind mount for local development.
4. Move configuration into `.env` and document every variable in `.env.example`.
5. Run `docker compose up --build`, then `docker compose down -v` and prove the app still starts clean.

## Deliverable

A Compose stack that starts the full app with one command.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. How do services resolve each other by name?
2. What does a named volume preserve?
3. Why is the `version:` key obsolete in Compose v2?

## Common pitfalls

- Do not use `localhost` for the database inside a container. Use the service name (`db`).
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add an Adminer service for browsing the database and a Compose profile for tests.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 78](day-78.md) · [Week 12](../weeks/week-12.md) · [Day 80 →](day-80.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
