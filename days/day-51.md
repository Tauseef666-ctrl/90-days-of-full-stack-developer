---
day: 51
week: 8
phase: "Backend"
title: "HTTP and Express 5 fundamentals"
estimated_time: "2–3 h"
---

# Day 51 — HTTP and Express 5 fundamentals

> **Today's outcome:** A working Express API with routes, params, query strings, JSON bodies, and status codes.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Express is small enough to see HTTP clearly. Learn it before Next.js so the framework's magic is not mysterious.

## Learn (45–60 min)

- [Express docs](https://expressjs.com/)
- [Express routing guide](https://expressjs.com/en/guide/routing.html)
- [MDN — HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create an Express 5 app with `GET /health`, `GET /tasks`, `GET /tasks/:id`, and `POST /tasks`.
2. Parse JSON with `express.json()` and read route params and query strings.
3. Return correct status codes: 200, 201, 204, 400, 404.
4. Add a catch-all 404 handler and a centralized error handler.
5. Test every route with `curl` or Bruno and save the requests.

## Deliverable

A working Express API with correct status codes and a request collection.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is middleware, and in what order does it run?
2. What is the difference between `req.params`, `req.query`, and `req.body`?
3. When should a create endpoint return 201 instead of 200?

## Common pitfalls

- Do not call `res.send()` twice. Guard every branch and return after sending a response.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add request logging with method, path, status, and duration.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 50](day-50.md) · [Week 8](../weeks/week-08.md) · [Day 52 →](day-52.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
