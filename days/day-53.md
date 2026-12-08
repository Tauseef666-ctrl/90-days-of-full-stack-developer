---
day: 53
week: 8
phase: "Backend"
title: "Middleware, validation, and error handling"
estimated_time: "2–3 h"
---

# Day 53 — Middleware, validation, and error handling

> **Today's outcome:** An API where every input is validated and every error has the same shape.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Validation and error handling are not cleanup tasks. They are the difference between a demo and a service.

## Learn (45–60 min)

- [Express error handling](https://expressjs.com/en/guide/error-handling.html)
- [Zod docs](https://zod.dev/)
- [Pino logger](https://getpino.io/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write a `validate(schema)` middleware that checks body, params, and query with Zod.
2. Create an `AppError` class with a status code and a machine-readable code.
3. Add a centralized error handler that logs the error and returns the standard shape.
4. Attach a request ID to every request and include it in logs and error responses.
5. Add a not-found handler and test five failure cases.

## Deliverable

A validated API with centralized errors, request IDs, and structured logs.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why does Express recognize an error handler with four arguments?
2. What is the difference between a 400 and a 422?
3. Why should production errors not include a stack trace?

## Common pitfalls

- Do not leak internal error messages or stack traces to clients. Log the detail; return a safe message.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `GET /metrics` endpoint with request counts and latencies.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 52](day-52.md) · [Week 8](../weeks/week-08.md) · [Day 54 →](day-54.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
