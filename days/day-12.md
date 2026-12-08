---
day: 12
week: 2
phase: "Foundations"
title: "Flexbox: one-dimensional layout"
estimated_time: "2–3 h"
---

# Day 12 — Flexbox: one-dimensional layout

> **Today's outcome:** A responsive navigation bar and card row built with Flexbox.

[Week 2 overview](../weeks/week-02.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Flexbox is the right tool for distributing space along one axis: nav bars, toolbars, card rows, and centering.

## Learn (45–60 min)

- [MDN — Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox)
- [Flexbox Froggy](https://flexboxfroggy.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a navigation bar with a logo on the left and links on the right using `display: flex`, `justify-content`, and `gap`.
2. Make it wrap gracefully on small screens without horizontal scrolling.
3. Build a row of three cards with equal heights using `flex: 1` and `gap`.
4. Complete Flexbox Froggy through level 24.
5. Document the main axis and cross axis with a diagram in your note.

## Deliverable

A Flexbox nav and card row that work at 320 px and 1440 px.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between the main axis and the cross axis?
2. What does `flex: 1` shorthand actually set?
3. When should you use Grid instead of Flexbox?

## Common pitfalls

- Do not use margins to create gaps between flex items. Use `gap`; it is simpler and does not collapse.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build the classic holy-grail layout with Flexbox, then rebuild it with Grid and compare.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 11](day-11.md) · [Week 2](../weeks/week-02.md) · [Day 13 →](day-13.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
