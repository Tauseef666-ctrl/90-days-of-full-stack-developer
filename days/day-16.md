---
day: 16
week: 3
phase: "Foundations"
title: "Modern CSS: custom properties, nesting, and :has()"
estimated_time: "2–3 h"
---

# Day 16 — Modern CSS: custom properties, nesting, and :has()

> **Today's outcome:** A stylesheet refactored to use design tokens, nesting, and relational selectors.

[Week 3 overview](../weeks/week-03.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Modern CSS removed a lot of the need for preprocessors and JavaScript layout hacks. Use the platform.

## Learn (45–60 min)

- [MDN — CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [MDN — CSS nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting/Using_CSS_nesting)
- [MDN — :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Move every color, spacing value, radius, and shadow into `:root` custom properties.
2. Refactor one component to use CSS nesting, keeping it shallow (two levels maximum).
3. Use `:has()` for a form row that highlights when its input is invalid.
4. Replace physical properties (`margin-left`) with logical ones (`margin-inline-start`).
5. Check browser support on Can I use and note any fallback you need.

## Deliverable

A tokenized, modern stylesheet with at least one `:has()` interaction.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. How do custom properties inherit?
2. What is the difference between nesting and a preprocessor?
3. What problem does `:has()` solve that CSS could not solve before?

## Common pitfalls

- Do not nest five levels deep just because you can. Deep nesting recreates specificity problems and hurts readability.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add `@layer` to organize reset, tokens, components, and utilities, and verify the cascade order.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 15](day-15.md) · [Week 3](../weeks/week-03.md) · [Day 17 →](day-17.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
