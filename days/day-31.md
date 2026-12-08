---
day: 31
week: 5
phase: "Frontend"
title: "Fetch, HTTP, and REST"
estimated_time: "2–3 h"
---

# Day 31 — Fetch, HTTP, and REST

> **Today's outcome:** A page that fetches real data and renders loading, error, and success states.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Talking to an API is the daily work of a full-stack developer. HTTP is the contract.

## Learn (45–60 min)

- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN — HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [MDN — HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Fetch a public API (for example `https://jsonplaceholder.typicode.com/posts`) and render the results.
2. Check `response.ok` and handle 404 and 500 explicitly. Remember: `fetch` does not reject on HTTP errors.
3. Render three states: loading, error with a retry button, and success.
4. Add an `AbortController` so a new search cancels the previous request.
5. Log the status code, headers, and parsed body for one request.

## Deliverable

A data-driven page with loading, error, and success states plus request cancellation.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Which HTTP methods are idempotent?
2. What is the difference between a 401 and a 403?
3. Why does `fetch` resolve on a 404?

## Common pitfalls

- Do not assume a resolved promise means success. Check `response.ok` and validate the body.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a debounced search input and cancel stale requests.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 30](day-30.md) · [Week 5](../weeks/week-05.md) · [Day 32 →](day-32.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
