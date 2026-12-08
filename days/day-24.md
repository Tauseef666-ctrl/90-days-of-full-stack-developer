---
day: 24
week: 4
phase: "Frontend"
title: "Arrays and objects: map, filter, reduce"
estimated_time: "2–3 h"
---

# Day 24 — Arrays and objects: map, filter, reduce

> **Today's outcome:** A data-transformation exercise set using immutable array methods.

[Week 4 overview](../weeks/week-04.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Most UI work is transforming arrays of objects. `map`, `filter`, and `reduce` are the daily tools.

## Learn (45–60 min)

- [MDN — Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [javascript.info](https://javascript.info/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create an array of 10 tasks with `id`, `title`, `completed`, and `priority`.
2. Use `map` to render titles, `filter` to get incomplete tasks, and `reduce` to count by priority.
3. Use `find`, `some`, `every`, `sort`, and `toSorted` (or a copy before sorting).
4. Practice destructuring and spread to update one task immutably.
5. Write a `groupBy` function and compare it with `Object.groupBy` if your runtime supports it.

## Deliverable

A transformation file with at least 12 operations and their outputs.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between `map` and `forEach`?
2. When would you use `reduce` instead of a `for` loop?
3. Why does `sort` mutate the original array?

## Common pitfalls

- Do not mutate arrays while rendering. Create a new array; React and every future maintainer will thank you.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Implement `map`, `filter`, and `reduce` from scratch on a custom array-like object.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 23](day-23.md) · [Week 4](../weeks/week-04.md) · [Day 25 →](day-25.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
