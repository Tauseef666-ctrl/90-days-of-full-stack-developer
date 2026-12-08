---
day: 41
week: 6
phase: "Frontend"
title: "Composition, custom hooks, and context"
estimated_time: "2–3 h"
---

# Day 41 — Composition, custom hooks, and context

> **Today's outcome:** A small hooks library and a themed layout built with composition instead of prop drilling.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Reuse in React is composition and hooks, not inheritance. This is how codebases stay small as they grow.

## Learn (45–60 min)

- [React — Learn](https://react.dev/learn)
- [React — Hooks reference](https://react.dev/reference/react)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write `useLocalStorage<T>`, `useDebounce`, and `useMediaQuery` with typed APIs.
2. Replace prop drilling with a `ThemeContext` and a `useTheme` hook.
3. Use `children` and slots to build a `Layout` component instead of adding ten boolean props.
4. Split one large component into a container (data) and presentational children.
5. Document when context is the right tool and when it is overkill.

## Deliverable

Three tested custom hooks and a composed layout with a theme toggle.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What makes a custom hook a hook?
2. Why can context cause unnecessary re-renders?
3. When is prop drilling actually fine?

## Common pitfalls

- Do not put every piece of state in context. Context is for values many components need, not a global variable drawer.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build a headless `useDisclosure` hook and use it for a modal and a dropdown.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 40](day-40.md) · [Week 6](../weeks/week-06.md) · [Day 42 →](day-42.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
