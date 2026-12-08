---
day: 88
week: 13
phase: "Career"
title: "Capstone sprint 3: quality and security"
estimated_time: "2–3 h"
---

# Day 88 — Capstone sprint 3: quality and security

> **Today's outcome:** A feature-complete, tested, accessible app that works on a phone.

[Week 13 overview](../weeks/week-13.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

The last 10% is what makes it credible. Quality is the difference between a demo and a product.

## Learn (45–60 min)

- [Playwright intro](https://playwright.dev/docs/intro)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [A11y Project checklist](https://www.a11yproject.com/checklist/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write one Playwright journey for the core flow and run it in CI.
2. Do a keyboard and screen-reader pass; fix labels, focus, and contrast.
3. Run the OWASP checklist: access control, injection, XSS, CSRF, secrets, headers.
4. Seed realistic data and test on a 375 px viewport.
5. Fix the three highest-impact issues, not all of them.

## Deliverable

A feature-complete, tested, accessible capstone with a security pass.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Can a stranger complete the core job on a phone?
2. Can you break authorization by changing an ID?
3. Does the E2E test run in CI?

## Common pitfalls

- Do not skip documentation until Day 89. Write setup steps as you go; you will forget them.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add error tracking and a health check before the final deploy.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 87](day-87.md) · [Week 13](../weeks/week-13.md) · [Day 89 →](day-89.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
