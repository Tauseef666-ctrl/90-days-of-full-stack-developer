---
day: 76
week: 11
phase: "Production"
title: "Code quality: lint, format, and strict types"
estimated_time: "2–3 h"
---

# Day 76 — Code quality: lint, format, and strict types

> **Today's outcome:** A clean lint and typecheck, a formatting standard, and a review checklist the whole repo follows.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Consistency lets reviewers focus on logic instead of style. Strict types catch bugs before users do.

## Learn (45–60 min)

- [ESLint docs](https://eslint.org/docs/latest/)
- [TypeScript strict options](https://www.typescriptlang.org/tsconfig/#strict)
- [Biome docs](https://biomejs.dev/)
- [Prettier docs](https://prettier.io/docs/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Set up ESLint 10 with a flat config and the TypeScript, React, hooks, and accessibility plugins.
2. Add Prettier or Biome and format the whole repo once.
3. Enable `strict`, `noUncheckedIndexedAccess`, and `noImplicitAny`; fix or annotate every error.
4. Adopt a no-`any` policy: use `unknown` plus narrowing, or a precise type.
5. Add `lint`, `format:check`, and `typecheck` scripts and run them in CI.

## Deliverable

A repo with zero lint errors, zero type errors, and documented quality rules.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between linting and formatting?
2. Why is `noUncheckedIndexedAccess` useful?
3. When is an ESLint disable comment acceptable?

## Common pitfalls

- Do not disable a rule globally because one file is awkward. Fix the file or add a narrow, commented exception.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a pre-commit hook with lint-staged so broken code cannot be committed.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 75](day-75.md) · [Week 11](../weeks/week-11.md) · [Day 77 →](day-77.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
