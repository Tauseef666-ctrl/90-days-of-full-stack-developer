---
day: 18
week: 3
phase: "Foundations"
title: "Design tokens and a small design system"
estimated_time: "2–3 h"
---

# Day 18 — Design tokens and a small design system

> **Today's outcome:** A documented token system for color, type, spacing, radius, and shadow.

[Week 3 overview](../weeks/week-03.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

A design system is how you make 50 screens feel like one product. Tokens are its vocabulary.

## Learn (45–60 min)

- [web.dev — Learn CSS](https://web.dev/learn/css)
- [Refactoring UI](https://www.refactoringui.com/)
- [Figma](https://www.figma.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Define primitive tokens (`--blue-500`, `--space-4`) and semantic tokens (`--color-primary`, `--surface`, `--text-muted`).
2. Build a type scale with sizes, line heights, and weights.
3. Define a color palette with accessible contrast for text on surfaces, in light and dark themes.
4. Create a `/styleguide` page or a `styleguide.html` showing buttons, inputs, cards, and alerts.
5. Document naming rules and one thing you deliberately left out.

## Deliverable

A `tokens.css` file, a styleguide page, and a short design-system README.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a primitive and a semantic token?
2. Why should components use semantic tokens instead of raw colors?
3. How do you test contrast across themes?

## Common pitfalls

- Do not create 47 shades of gray. Start with a small scale and add only when a real component needs it.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a dark theme by overriding only semantic tokens, then screenshot both themes.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 17](day-17.md) · [Week 3](../weeks/week-03.md) · [Day 19 →](day-19.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
