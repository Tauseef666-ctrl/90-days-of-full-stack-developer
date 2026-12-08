---
day: 9
week: 2
phase: "Foundations"
title: "Forms part 2: groups, errors, and choices"
estimated_time: "2–3 h"
---

# Day 9 — Forms part 2: groups, errors, and choices

> **Today's outcome:** A complete form with fieldsets, radio groups, checkboxes, and accessible error messages.

[Week 2 overview](../weeks/week-02.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Real forms are more than text inputs. Grouping and error messaging are where most accessibility bugs hide.

## Learn (45–60 min)

- [MDN — Web forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)
- [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add a `fieldset` with a `legend` for a radio group (contact preference) and a checkbox group (topics).
2. Add a `select` with a default disabled option and a `textarea` with a character counter.
3. Build error messages in the HTML that are linked with `aria-describedby` and `aria-invalid`.
4. Add a `novalidate` version and a short script that validates on submit and focuses the first invalid field.
5. Test the form with the keyboard only: Tab order, Space to toggle, Enter to submit.

## Deliverable

A complete, keyboard-accessible form with inline errors.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why do radio buttons need a `fieldset` and `legend`?
2. What does `aria-describedby` do?
3. Why focus the first invalid field after a failed submit?

## Common pitfalls

- Do not build custom radio buttons out of `div`s. Native controls are accessible, focusable, and free.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a multi-step form with a progress indicator and preserve values between steps.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 8](day-08.md) · [Week 2](../weeks/week-02.md) · [Day 10 →](day-10.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
