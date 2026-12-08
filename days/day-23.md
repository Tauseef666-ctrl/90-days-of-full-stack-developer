---
day: 23
week: 4
phase: "Frontend"
title: "Control flow, functions, scope, and closures"
estimated_time: "2–3 h"
---

# Day 23 — Control flow, functions, scope, and closures

> **Today's outcome:** Eight function exercises and a working closure-based counter.

[Week 4 overview](../weeks/week-04.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Functions and scope are the grammar of JavaScript. Closures explain hooks, callbacks, and module privacy.

## Learn (45–60 min)

- [javascript.info](https://javascript.info/)
- [MDN — Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write functions with early returns instead of deeply nested `if` statements.
2. Build a `makeCounter()` closure that returns `increment`, `decrement`, and `value`.
3. Write a `once(fn)` function that only runs once, and explain why the closure works.
4. Convert three functions to arrow functions, then note when arrow functions are a bad fit.
5. Complete five Exercism JavaScript exercises.

## Deliverable

Eight solved exercises, including `makeCounter` and `once`, with tests or manual checks.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is a closure, in one sentence?
2. What is the difference between a parameter and an argument?
3. Why does a function declared with `var` behave differently from a function declaration?

## Common pitfalls

- Do not use `var` and rely on hoisting. Use `const` by default and `let` only when reassignment is real.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Write `compose` and `pipe`, then use them to build a small data-cleaning pipeline.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 22](day-22.md) · [Week 4](../weeks/week-04.md) · [Day 24 →](day-24.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
