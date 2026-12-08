---
day: 33
week: 5
phase: "Frontend"
title: "Browser storage and caching"
estimated_time: "2–3 h"
---

# Day 33 — Browser storage and caching

> **Today's outcome:** A written storage decision matrix and an implementation using the right store.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Cookies, localStorage, sessionStorage, and IndexedDB solve different problems. Choosing wrong creates security or performance bugs.

## Learn (45–60 min)

- [MDN — localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN — IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [MDN — Document.cookie](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a comparison table: capacity, lifetime, scope, sent to server, synchronous, XSS risk.
2. Store a small preference in `localStorage`, a per-tab draft in `sessionStorage`, and a larger dataset in IndexedDB.
3. Inspect cookies in DevTools, including `HttpOnly`, `Secure`, and `SameSite` flags.
4. Implement a cache-first fetch that falls back to stored data when offline.
5. Write a one-page decision guide for your future projects.

## Deliverable

A storage comparison table and a working offline-first data flow.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Which storage mechanism is sent to the server automatically?
2. Why is `HttpOnly` important for session cookies?
3. When is IndexedDB worth the extra complexity?

## Common pitfalls

- Do not store auth tokens in `localStorage` or `sessionStorage`. Prefer `HttpOnly`, `Secure`, `SameSite` cookies.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a service worker that serves a cached shell when the network is offline.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 32](day-32.md) · [Week 5](../weeks/week-05.md) · [Day 34 →](day-34.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
