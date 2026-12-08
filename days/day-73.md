---
day: 73
week: 11
phase: "Production"
title: "End-to-end tests with Playwright"
estimated_time: "2–3 h"
---

# Day 73 — End-to-end tests with Playwright

> **Today's outcome:** A critical user journey that passes locally and in CI, with traces on failure.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

E2E tests are the only tests that prove the whole system works together. They are slow, so use them sparingly and well.

## Learn (45–60 min)

- [Playwright intro](https://playwright.dev/docs/intro)
- [Playwright best practices](https://playwright.dev/docs/best-practices)
- [GitHub Actions docs](https://docs.github.com/en/actions)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Install Playwright and configure Chromium, Firefox, and WebKit (or Chromium plus mobile).
2. Write the journey: sign up, create a project, create a task, complete it, reload, and see it persisted.
3. Use `storageState` to reuse authentication instead of logging in through the UI for every test.
4. Enable traces and screenshots on failure; run the suite in CI.
5. Fix one flaky test by replacing a sleep with a web-first assertion.

## Deliverable

A passing E2E journey in CI with a trace artifact on failure.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is `waitForTimeout` a bad practice?
2. What is `storageState` used for?
3. Which journeys deserve E2E coverage, and which do not?

## Common pitfalls

- Do not E2E-test every validation message. Test the critical path and let integration tests cover the rest.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add an accessibility scan with `@axe-core/playwright` and fix the first violation.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 72](day-72.md) · [Week 11](../weeks/week-11.md) · [Day 74 →](day-74.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
