---
day: 52
week: 8
phase: "Backend"
title: "REST API design"
estimated_time: "2–3 h"
---

# Day 52 — REST API design

> **Today's outcome:** A written API contract with resources, pagination, filtering, errors, and versioning.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

A working endpoint is not an API design. Consistency and predictability are what make an API usable.

## Learn (45–60 min)

- [REST API tutorial](https://restfulapi.net/)
- [Microsoft REST API guidelines](https://github.com/microsoft/api-guidelines)
- [MDN — HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Design the TaskFlow API as resources: projects, tasks, labels, and users.
2. Define list endpoints with `page`, `limit`, `sort`, `order`, and filters; document the response envelope.
3. Design a consistent error shape with `code`, `message`, `details`, and `requestId`.
4. Decide on versioning (`/api/v1`) and write down the trade-offs.
5. Sketch the contract in OpenAPI or a Markdown table and review it before coding.

## Deliverable

An API design document with endpoints, payloads, errors, and pagination.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why should `PUT` be idempotent?
2. What is the difference between 400, 401, 403, 404, and 422?
3. Why avoid verbs in resource URLs?

## Common pitfalls

- Do not return a bare array for a paginated collection. Return metadata so clients can build pagination.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Write an OpenAPI file for three endpoints and render it with Scalar or Swagger UI.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 51](day-51.md) · [Week 8](../weeks/week-08.md) · [Day 53 →](day-53.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
