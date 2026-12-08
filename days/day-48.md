---
day: 48
week: 7
phase: "Frontend"
title: "Testing React with Testing Library and MSW"
estimated_time: "2–3 h"
---

# Day 48 — Testing React with Testing Library and MSW

> **Today's outcome:** A component test suite that queries by role and mocks the network at the boundary.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Tests that mirror how users interact survive refactors. Tests tied to class names break for no reason.

## Learn (45–60 min)

- [Testing Library docs](https://testing-library.com/docs/)
- [MSW docs](https://mswjs.io/docs/)
- [Vitest guide](https://vitest.dev/guide/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Set up Vitest, jsdom, Testing Library, and `jest-dom` matchers.
2. Test a form: render, type, submit, assert the success message and the validation error.
3. Use `getByRole`, `getByLabelText`, and `findByText` instead of `container.querySelector`.
4. Mock the API with MSW handlers for success, 404, and 500.
5. Add one accessibility assertion with `axe` or a role-based check.

## Deliverable

A passing component suite covering success, validation, and network failure.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is `getByRole` the preferred query?
2. What is the difference between `userEvent` and `fireEvent`?
3. Why mock at the network boundary instead of mocking the module?

## Common pitfalls

- Do not test implementation details like state variables or class names. Test what the user sees and does.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a test for keyboard-only dialog interaction, including focus return.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 47](day-47.md) · [Week 7](../weeks/week-07.md) · [Day 49 →](day-49.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
