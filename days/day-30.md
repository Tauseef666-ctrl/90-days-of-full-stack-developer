---
day: 30
week: 5
phase: "Frontend"
title: "Async JavaScript: promises and the event loop"
estimated_time: "2–3 h"
---

# Day 30 — Async JavaScript: promises and the event loop

> **Today's outcome:** A set of async exercises and a loading UI that handles success and failure.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Every API call, database query, and file read is async. Misunderstanding it produces race conditions and frozen UIs.

## Learn (45–60 min)

- [javascript.info — Async](https://javascript.info/async)
- [MDN — JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write a `delay(ms)` function that returns a promise, then chain three delays.
2. Convert a callback-style function to a promise and then to `async/await`.
3. Run two fake requests in parallel with `Promise.all` and time the difference versus sequential awaits.
4. Use `Promise.allSettled` and handle one rejected request without losing the successful ones.
5. Predict the console order of a script with `setTimeout`, a promise, and synchronous logs; then verify.

## Deliverable

An async exercise file and a written explanation of the event loop using your own output.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between the microtask and macrotask queues?
2. What happens if you forget `await`?
3. When would you use `Promise.allSettled` instead of `Promise.all`?

## Common pitfalls

- Do not use `async` in a `forEach` callback and expect it to wait. Use `for...of` or `Promise.all` with `map`.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Implement a small `promiseAll` from scratch and test it with three promises.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 29](day-29.md) · [Week 5](../weeks/week-05.md) · [Day 31 →](day-31.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
