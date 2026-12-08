---
day: 27
week: 4
phase: "Frontend"
title: "Errors, debugging, and DevTools"
estimated_time: "2–3 h"
---

# Day 27 — Errors, debugging, and DevTools

> **Today's outcome:** A debugging log from a deliberately broken app, plus a fixed version.

[Week 4 overview](../weeks/week-04.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Professional developers are not people who never break things; they are people who can find the break quickly.

## Learn (45–60 min)

- [Chrome DevTools docs](https://developer.chrome.com/docs/devtools/)
- [MDN — JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Break your task app in three ways: a typo, a wrong DOM selector, and malformed JSON in storage.
2. Use the Console, Sources, breakpoints, and `debugger` to find each bug.
3. Add `try/catch` around storage reads and a user-friendly error message.
4. Create a custom `ValidationError` class and use `instanceof` to handle it differently.
5. Write a bug write-up: symptom, cause, fix, lesson.

## Deliverable

A fixed app and a written debugging log with three bugs.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between `throw` and `return` for errors?
2. When does the `finally` block run?
3. How do you pause on an exception in DevTools?

## Common pitfalls

- Do not swallow errors with an empty `catch`. Log them, show a useful message, or rethrow.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a global `window.onerror` handler that displays a non-blocking error banner.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 26](day-26.md) · [Week 4](../weeks/week-04.md) · [Day 28 →](day-28.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
