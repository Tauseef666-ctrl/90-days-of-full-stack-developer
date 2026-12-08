---
day: 46
week: 7
phase: "Frontend"
title: "Forms and validation with React Hook Form + Zod"
estimated_time: "2–3 h"
---

# Day 46 — Forms and validation with React Hook Form + Zod

> **Today's outcome:** A typed, accessible form with schema validation and server-error handling.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Forms are the highest-friction part of most apps. A schema shared by client and server eliminates a whole class of bugs.

## Learn (45–60 min)

- [React Hook Form](https://react-hook-form.com/get-started)
- [Zod docs](https://zod.dev/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Define a Zod schema for a project or task form and infer the TypeScript type.
2. Build the form with React Hook Form, `zodResolver`, and typed field errors.
3. Add async validation for a unique project name, with a loading state.
4. Show errors inline, link them with `aria-describedby`, and focus the first invalid field.
5. Handle a server-side validation error returned by the API.

## Deliverable

A validated, accessible form with shared client/server schema.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why validate on the server if you already validate on the client?
2. What does `z.infer` produce?
3. How do you make an error message announced by a screen reader?

## Common pitfalls

- Client validation is UX; server validation is security. You need both.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Build a three-step wizard with per-step validation and preserved values.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 45](day-45.md) · [Week 7](../weeks/week-07.md) · [Day 47 →](day-47.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
