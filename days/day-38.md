---
day: 38
week: 6
phase: "Frontend"
title: "React fundamentals: components and JSX"
estimated_time: "2–3 h"
---

# Day 38 — React fundamentals: components and JSX

> **Today's outcome:** A React + TypeScript app with typed components, props, and lists.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

React is a mental model, not a list of APIs. Components and one-way data flow are the foundation.

## Learn (45–60 min)

- [React — Learn](https://react.dev/learn)
- [Codevolution — React 19 tutorial](https://www.youtube.com/playlist?list=PLC3y8-rFHvwg9D7EOSEBabuutIdKZN5V3)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a React + TypeScript app with Vite and inspect the generated structure.
2. Build `Button`, `Card`, and `Badge` components with typed props and `children`.
3. Render a list of tasks with a stable `key`; explain why the index is a poor key for reorderable lists.
4. Keep components pure: no mutations during render, no side effects in the component body.
5. Build a static page that composes the components.

## Deliverable

A component library page with typed, reusable components.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What does JSX compile to?
2. Why is `key` needed when rendering a list?
3. What makes a component pure?

## Common pitfalls

- Do not mutate props or state objects. Create new objects and arrays so React can detect changes.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build a compound `Tabs` component with `Tabs`, `TabList`, `Tab`, and `TabPanel`.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 37](day-37.md) · [Week 6](../weeks/week-06.md) · [Day 39 →](day-39.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
