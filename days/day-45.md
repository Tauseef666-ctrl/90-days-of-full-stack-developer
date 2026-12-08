---
day: 45
week: 7
phase: "Frontend"
title: "Choosing a state management approach"
estimated_time: "2–3 h"
---

# Day 45 — Choosing a state management approach

> **Today's outcome:** A written state architecture decision and one refactor using the right tool.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Most state bugs are classification bugs. Knowing whether state is local, shared, server, or URL state solves half the problem.

## Learn (45–60 min)

- [React — Learn](https://react.dev/learn)
- [Zustand docs](https://zustand.docs.pmnd.rs/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Classify every piece of state in TaskFlow: local, lifted, context, server, URL, or form state.
2. Refactor a complex form with `useReducer` and typed actions.
3. Move theme and auth user into context; move UI preferences into a small Zustand store.
4. Write a decision table: tool, when to use it, when not to.
5. Remove one piece of unnecessary global state.

## Deliverable

A state architecture document and a refactor that removes duplicated state.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When is `useReducer` better than `useState`?
2. Why is Zustand often preferred over context for frequently changing values?
3. Which state should live in the URL?

## Common pitfalls

- Do not reach for a global store on day one. Start local, lift only when two components need the same value.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Model a multi-step checkout as a state machine with explicit transitions.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 44](day-44.md) · [Week 7](../weeks/week-07.md) · [Day 46 →](day-46.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
