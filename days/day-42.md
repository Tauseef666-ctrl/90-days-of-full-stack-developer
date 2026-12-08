---
day: 42
week: 6
phase: "Frontend"
title: "Project day: typed React task manager"
estimated_time: "2–3 h"
---

# Day 42 — Project day: typed React task manager

> **Today's outcome:** A deployed React + TypeScript task manager with projects, filters, persistence, and keyboard support.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is the bridge from exercises to a real app. It will become TaskFlow's frontend in the next phase.

## Learn (45–60 min)

- [React — Learn](https://react.dev/learn)
- [Testing Library docs](https://testing-library.com/docs/)
- [Vercel deployments](https://vercel.com/docs/deployments/overview)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a task manager with projects, tasks, priorities, and filters.
2. Persist to `localStorage` with a typed, versioned schema and safe parsing.
3. Add keyboard support: Enter to add, Space to toggle, Escape to close a dialog.
4. Add an empty state, a loading skeleton for the initial read, and a friendly error state.
5. Deploy to Vercel or Netlify, write the README, and complete the Week 6 review.

## Deliverable

A live typed task manager, a clean README, and a Week 6 review.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Is your state minimal, or do you have duplicated derived state?
2. What happens if `localStorage` contains invalid JSON?
3. Can you add, complete, and delete a task with the keyboard?

## Common pitfalls

- Do not start the backend yet. The frontend must work with local data before you add network complexity.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add drag-and-drop reordering with a keyboard-accessible fallback (move up/down buttons).

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 41](day-41.md) · [Week 6](../weeks/week-06.md) · [Day 43 →](day-43.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
