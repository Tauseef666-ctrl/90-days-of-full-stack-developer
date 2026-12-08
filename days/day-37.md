---
day: 37
week: 6
phase: "Frontend"
title: "Generics, utility types, and type-safe APIs"
estimated_time: "2–3 h"
---

# Day 37 — Generics, utility types, and type-safe APIs

> **Today's outcome:** A typed API layer with generics, utility types, and runtime validation at the boundary.

[Week 6 overview](../weeks/week-06.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Types are a design tool. Good generics make reusable code safe; bad generics make code unreadable.

## Learn (45–60 min)

- [Total TypeScript: Essentials (free book)](https://www.totaltypescript.com/books/total-typescript-essentials)
- [Type Challenges](https://github.com/type-challenges/type-challenges)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write a generic `apiGet<T>(url: string): Promise<T>` and use it with three response types.
2. Practice `Pick`, `Omit`, `Partial`, `Required`, and `Record` on a `Task` type.
3. Use `satisfies` to validate a config object without widening its literal types.
4. Add Zod schemas for two API responses and infer the TypeScript types from the schemas.
5. Complete five easy Type Challenges.

## Deliverable

A typed API module with generic helpers and Zod-inferred response types.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What does a generic constraint (`T extends ...`) do?
2. What is the difference between a type assertion and validation?
3. When is `satisfies` better than a type annotation?

## Common pitfalls

- Do not over-engineer types. If a type is harder to read than the runtime code, simplify it.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Write a `DeepPartial<T>` utility type and use it for a patch payload.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 36](day-36.md) · [Week 6](../weeks/week-06.md) · [Day 38 →](day-38.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
