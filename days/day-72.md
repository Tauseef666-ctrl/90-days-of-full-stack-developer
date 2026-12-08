---
day: 72
week: 11
phase: "Production"
title: "Integration tests with a real database"
estimated_time: "2–3 h"
---

# Day 72 — Integration tests with a real database

> **Today's outcome:** An isolated integration suite that tests auth, ownership, validation, and database behavior.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Unit tests cannot catch a broken query or a missing authorization check. Integration tests can.

## Learn (45–60 min)

- [Vitest guide](https://vitest.dev/guide/)
- [Supertest](https://github.com/ladjs/supertest)
- [Testcontainers for Node.js](https://node.testcontainers.org/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a separate test database and a script that migrates and seeds it.
2. Write factories for users, projects, and tasks so each test starts from a known state.
3. Test the happy path, validation failure, unauthenticated request, and another user's resource.
4. Reset data between tests with a transaction rollback or a truncate helper.
5. Run the suite twice in a row to prove it is deterministic.

## Deliverable

A deterministic integration suite covering auth, ownership, validation, and persistence.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is a shared development database a bad test environment?
2. How do you test that user A cannot read user B's task?
3. What makes a test flaky?

## Common pitfalls

- Do not depend on test execution order. Each test must create its own data and clean up or roll back.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Use Testcontainers to spin up PostgreSQL for the test suite, then compare startup time with a local database.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 71](day-71.md) · [Week 11](../weeks/week-11.md) · [Day 73 →](day-73.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
