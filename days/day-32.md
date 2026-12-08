---
day: 32
week: 5
phase: "Frontend"
title: "APIs in practice: auth, pagination, and rate limits"
estimated_time: "2–3 h"
---

# Day 32 — APIs in practice: auth, pagination, and rate limits

> **Today's outcome:** A paginated search UI that handles API keys, errors, and rate limits correctly.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Real APIs are not just GET requests. Pagination, auth, and rate limits are where production bugs live.

## Learn (45–60 min)

- [REST API tutorial](https://restfulapi.net/)
- [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [Public APIs list](https://github.com/public-apis/public-apis)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add query parameters for search, page, and page size; render pagination controls.
2. Read the API key from an environment variable (`.env`) and understand why a Vite key is public.
3. Handle a 429 response with a friendly message and a retry delay.
4. Inspect a CORS preflight request in the Network tab and explain why it happened.
5. Write a short API integration note: base URL, auth, rate limit, pagination style.

## Deliverable

A paginated, searchable API UI with a documented integration note.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is a Vite `VITE_` variable not a secret?
2. What triggers a CORS preflight?
3. What is the difference between offset pagination and cursor pagination?

## Common pitfalls

- Never put a private API key in frontend code. Anyone can read the bundle. Proxy through your server.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add infinite scroll with an `IntersectionObserver` and compare it with pagination.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 31](day-31.md) · [Week 5](../weeks/week-05.md) · [Day 33 →](day-33.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
