---
day: 71
week: 11
phase: "Production"
title: "Testing strategy: what to test and what not to"
estimated_time: "2–3 h"
---

# Day 71 — Testing strategy: what to test and what not to

> **Today's outcome:** A written test plan with confidence goals, coverage targets, and a CI time budget.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Testing everything is as wasteful as testing nothing. A strategy tells you where confidence is cheapest.

## Learn (45–60 min)

- [Kent C. Dodds — Testing Trophy](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications)
- [Vitest guide](https://vitest.dev/guide/)
- [Playwright best practices](https://playwright.dev/docs/best-practices)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Map TaskFlow's features to the test level that gives the most confidence per minute.
2. Set a coverage target for logic, not a blanket 100% goal.
3. List the five user journeys that must never break.
4. Define what you will not test and why (for example, third-party UI internals).
5. Write the plan in `docs/testing.md` and estimate CI runtime.

## Deliverable

A one-page testing strategy with a journey list and explicit non-goals.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the testing trophy, and how does it differ from the pyramid?
2. Why is coverage a weak signal on its own?
3. Which five journeys deserve E2E tests?

## Common pitfalls

- Do not aim for 100% coverage. It encourages tests of getters and implementation details while real flows remain untested.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a mutation-testing experiment on one module and see whether your tests catch the changes.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 70](day-70.md) · [Week 11](../weeks/week-11.md) · [Day 72 →](day-72.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
