---
day: 17
week: 3
phase: "Foundations"
title: "Motion: transitions, keyframes, and restraint"
estimated_time: "2–3 h"
---

# Day 17 — Motion: transitions, keyframes, and restraint

> **Today's outcome:** Polished hover, focus, and loading animations that respect reduced-motion preferences.

[Week 3 overview](../weeks/week-03.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Motion communicates state and hierarchy. Bad motion distracts; good motion makes an interface feel alive and understandable.

## Learn (45–60 min)

- [MDN — CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions)
- [MDN — CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations)
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add a 150–200 ms transition to buttons, links, and cards for `transform`, `opacity`, and `box-shadow`.
2. Build a skeleton loader with a `@keyframes` shimmer.
3. Animate a dialog or drawer with `transform` and `opacity`, not `width` or `top`.
4. Add a `@media (prefers-reduced-motion: reduce)` block that disables non-essential motion.
5. Record a before/after GIF for your README.

## Deliverable

Three purposeful animations and a reduced-motion fallback.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When should you use a transition versus an animation?
2. Why are `transform` and `opacity` cheaper to animate than `width` and `height`?
3. What does `prefers-reduced-motion` protect users from?

## Common pitfalls

- Do not animate everything. If every element moves, nothing feels important.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a CSS-only view transition between two pages using the View Transitions API, with a fallback.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 16](day-16.md) · [Week 3](../weeks/week-03.md) · [Day 18 →](day-18.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
