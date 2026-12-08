---
day: 34
week: 5
phase: "Frontend"
title: "Testing with Vitest"
estimated_time: "2–3 h"
---

# Day 34 — Testing with Vitest

> **Today's outcome:** A unit test suite for pure logic with mocked network calls and a coverage report.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Tests are how you change code without fear. They are also the difference between a demo and a project you can maintain.

## Learn (45–60 min)

- [Vitest guide](https://vitest.dev/guide/)
- [Vitest API](https://vitest.dev/api/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Install Vitest and add `test`, `test:watch`, and `coverage` scripts.
2. Extract pure functions from the quiz or dashboard (score, filter, paginate, format) and test them.
3. Test edge cases: empty input, invalid input, boundary values, and failure paths.
4. Mock `fetch` with `vi.fn()` and assert both success and error handling.
5. Run coverage and inspect one uncovered branch. Add a test or explain why it is untestable.

## Deliverable

A passing test suite with coverage output and a note on what is not tested.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a unit test and an integration test?
2. Why should tests assert behavior rather than implementation?
3. What does a coverage percentage not tell you?

## Common pitfalls

- Do not chase 100% coverage. Test the behavior that can break and the edge cases users will hit.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Practice TDD: write a failing test for a new filter, then implement it until green.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 33](day-33.md) · [Week 5](../weeks/week-05.md) · [Day 35 →](day-35.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
