---
day: 40
week: 6
phase: "Frontend"
title: "Effects, refs, and the Rules of React"
estimated_time: "2–3 h"
---

# Day 40 — Effects, refs, and the Rules of React

> **Today's outcome:** A data-fetching component with correct cleanup and a written list of effects you removed.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Most React bugs come from unnecessary effects. Knowing when not to use `useEffect` is the senior move.

## Learn (45–60 min)

- [React — Learn](https://react.dev/learn)
- [React — Rules of React](https://react.dev/reference/rules)
- [React Compiler](https://react.dev/learn/react-compiler)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Fetch data in an effect with `AbortController`, loading state, error state, and cleanup.
2. Use a ref to focus an input after a dialog opens, and explain why state would be wrong.
3. Remove one unnecessary effect by deriving the value during render.
4. Explain why StrictMode runs effects twice in development and why that is useful.
5. Write down the Rules of React in your own words: pure render, no side effects during render, hooks at the top level.

## Deliverable

A correct data-fetching component and a note listing three effects you avoided.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When should you not use `useEffect`?
2. What does the cleanup function do?
3. Why is a ref better than state for focusing an element?

## Common pitfalls

- Do not use an effect to synchronize derived state. Compute it during render; effects are for external systems.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build a `useFetch<T>` hook with abort, loading, error, and refetch.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 39](day-39.md) · [Week 6](../weeks/week-06.md) · [Day 41 →](day-41.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
