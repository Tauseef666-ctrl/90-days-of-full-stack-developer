---
day: 39
week: 6
phase: "Frontend"
title: "State, events, and controlled forms"
estimated_time: "2–3 h"
---

# Day 39 — State, events, and controlled forms

> **Today's outcome:** An interactive React task list with add, toggle, delete, and filter.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

State is the heart of React. If you can model state well, the UI becomes a rendering problem, not a DOM problem.

## Learn (45–60 min)

- [React — Learn](https://react.dev/learn)
- [React — Hooks reference](https://react.dev/reference/react)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a task list with `useState`, add via a controlled form, toggle with a checkbox, and delete with a button.
2. Lift the filter state to the parent and derive the visible list instead of storing a second array.
3. Update arrays immutably with spread and `map`.
4. Add a controlled input with validation and an error message tied to the input.
5. Explain why the UI updates when state changes.

## Deliverable

A working React task list with controlled inputs and derived filtering.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between controlled and uncontrolled inputs?
2. Why is storing derived state a bug waiting to happen?
3. What happens when you call a state setter with the same value?

## Common pitfalls

- Do not store `filteredTasks` in state. Store the filter and compute the visible list during render.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add undo for delete by keeping the last removed task and a timer.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 38](day-38.md) · [Week 6](../weeks/week-06.md) · [Day 40 →](day-40.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
