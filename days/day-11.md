---
day: 11
week: 2
phase: "Foundations"
title: "Typography, spacing, and visual rhythm"
estimated_time: "2–3 h"
---

# Day 11 — Typography, spacing, and visual rhythm

> **Today's outcome:** A readable page with a deliberate type scale, line length, and spacing system.

[Week 2 overview](../weeks/week-02.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Users cannot see your code, but they feel your spacing. Typography is the fastest way to look professional.

## Learn (45–60 min)

- [web.dev — Learn CSS](https://web.dev/learn/css)
- [Practical Typography](https://practicaltypography.com/)
- [Google Fonts](https://fonts.google.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Choose two fonts maximum (one for headings, one for body) from Google Fonts or Fontsource.
2. Define a type scale with `rem` (for example 0.875, 1, 1.25, 1.5, 2, 3).
3. Set body `line-height` to 1.5–1.7 and limit measure to 60–75 characters with `max-width`.
4. Define a spacing scale (4, 8, 12, 16, 24, 32, 48, 64 px) and use it everywhere.
5. Compare the page at 16 px and 200% zoom. Fix anything that breaks.

## Deliverable

A readable, consistent page with documented type and spacing scales.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is a line length of 100+ characters hard to read?
2. What is the difference between `rem` and `px` for accessibility?
3. Why limit yourself to two font families and three weights?

## Common pitfalls

- Do not use five fonts and eight weights because they look nice in isolation. Consistency beats novelty.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Make the main heading fluid with `clamp(2rem, 5vw, 4rem)` and test it at three widths.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 10](day-10.md) · [Week 2](../weeks/week-02.md) · [Day 12 →](day-12.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
