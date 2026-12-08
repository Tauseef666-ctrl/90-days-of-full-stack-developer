---
day: 36
week: 6
phase: "Frontend"
title: "TypeScript fundamentals"
estimated_time: "2–3 h"
---

# Day 36 — TypeScript fundamentals

> **Today's outcome:** Your JavaScript utilities converted to strict TypeScript with meaningful types.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

TypeScript catches the mistakes you would otherwise find in production. It is the default for professional React and Node work.

## Learn (45–60 min)

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a Vite `vanilla-ts` project or add TypeScript to an existing folder with `tsc --init`.
2. Enable `strict`, `noUncheckedIndexedAccess`, and `noImplicitOverride` in `tsconfig.json`.
3. Type the quiz or dashboard data with `type` and `interface`; decide which fits each case.
4. Practice unions, literal types, and narrowing with `typeof`, `in`, and discriminant checks.
5. Convert five JavaScript functions and fix every error without using `any`.

## Deliverable

Five typed functions and a `tsconfig.json` with strict mode enabled.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. When would you use a `type` instead of an `interface`?
2. What is the difference between `unknown` and `any`?
3. How does a discriminated union enable exhaustive checks?

## Common pitfalls

- Do not silence errors with `any`. Use `unknown` and narrow, or model the data more precisely.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Type an API response as a discriminated union of `idle`, `loading`, `success`, and `error`.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 35](day-35.md) · [Week 6](../weeks/week-06.md) · [Day 37 →](day-37.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
