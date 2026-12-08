---
day: 15
week: 3
phase: "Foundations"
title: "Fluid responsive design and container queries"
estimated_time: "2–3 h"
---

# Day 15 — Fluid responsive design and container queries

> **Today's outcome:** A layout that adapts to its container, not just the viewport, with fluid type and spacing.

[Week 3 overview](../weeks/week-03.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Modern responsive design is more than media queries. Components need to respond to the space they are given.

## Learn (45–60 min)

- [MDN — Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)
- [MDN — Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
- [web.dev — Learn Responsive Design](https://web.dev/learn/design)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Replace one fixed heading size with `clamp()` and test at 320, 768, and 1440 px.
2. Use `min()`, `max()`, and `clamp()` for spacing so it scales without breakpoints.
3. Add a container query to a card component: stack its content below 320 px of container width.
4. Use `aspect-ratio` for media containers instead of fixed heights.
5. Document which decisions are viewport-based and which are container-based.

## Deliverable

A fluid layout and a container-query card with a written rationale.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When is a container query better than a media query?
2. What does `clamp(1rem, 2.5vw, 2rem)` do?
3. Why are fixed heights a responsive-design smell?

## Common pitfalls

- Do not use viewport units for every font size; text can become unreadably small or huge. Clamp it.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build a component that changes from a row to a stack based on its container, then place it in two different layouts.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 14](day-14.md) · [Week 3](../weeks/week-03.md) · [Day 16 →](day-16.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
