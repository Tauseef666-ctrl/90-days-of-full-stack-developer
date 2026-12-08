---
day: 13
week: 2
phase: "Foundations"
title: "CSS Grid: two-dimensional layout"
estimated_time: "2–3 h"
---

# Day 13 — CSS Grid: two-dimensional layout

> **Today's outcome:** A page layout built with `grid-template-areas` that rearranges cleanly on mobile.

[Week 2 overview](../weeks/week-02.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Grid is the right tool for page-level layout and any design that needs rows and columns at the same time.

## Learn (45–60 min)

- [MDN — CSS Grid](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids)
- [Grid Garden](https://cssgridgarden.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a page layout with `grid-template-areas` for header, sidebar, main, and footer.
2. Use `repeat(auto-fit, minmax(240px, 1fr))` for a responsive card grid.
3. Rearrange the areas in a media query so the sidebar moves below the main content on mobile.
4. Complete Grid Garden through level 28.
5. Compare the same layout in Flexbox and Grid. Write one sentence on when you would choose each.

## Deliverable

A Grid-based page layout with a responsive card grid and a mobile rearrangement.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What does the `fr` unit represent?
2. What is the difference between `auto-fit` and `auto-fill`?
3. What is an implicit grid track?

## Common pitfalls

- Do not use Grid for a simple row of buttons. One-dimensional layouts are usually a Flexbox job.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build a dashboard with a collapsible sidebar using only CSS Grid and `:has()`.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 12](day-12.md) · [Week 2](../weeks/week-02.md) · [Day 14 →](day-14.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
