---
day: 19
week: 3
phase: "Foundations"
title: "Tailwind CSS 4: utility-first styling"
estimated_time: "2–3 h"
---

# Day 19 — Tailwind CSS 4: utility-first styling

> **Today's outcome:** A page rebuilt with Tailwind 4 using CSS-first theme tokens and responsive variants.

[Week 3 overview](../weeks/week-03.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Tailwind is the most common styling tool in React job listings. Learn it as a system, not as a list of classes.

## Learn (45–60 min)

- [Tailwind CSS docs](https://tailwindcss.com/docs)
- [shadcn/ui docs](https://ui.shadcn.com/docs)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a Vite or Next.js app and install Tailwind 4 with `@import "tailwindcss";`.
2. Define your tokens in `@theme` (colors, fonts, spacing) instead of a JavaScript config.
3. Rebuild the landing page hero and feature cards with utilities and responsive prefixes (`sm:`, `md:`, `lg:`).
4. Extract repeated patterns into components or `@utility` rules only after the third repetition.
5. Compare the Tailwind version with your hand-written CSS and write down the trade-offs.

## Deliverable

A Tailwind 4 page with a custom theme and a short trade-off note.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. How does Tailwind 4 configure theme tokens differently from v3?
2. When should you extract a component instead of repeating utilities?
3. What is the cost of arbitrary values like `w-[437px]`?

## Common pitfalls

- Do not fill the markup with arbitrary values. If a value repeats, it belongs in the theme.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Install shadcn/ui, add a Button and a Dialog, and inspect how it handles accessibility.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 18](day-18.md) · [Week 3](../weeks/week-03.md) · [Day 20 →](day-20.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
