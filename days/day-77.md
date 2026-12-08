---
day: 77
week: 11
phase: "Production"
title: "Project day: harden TaskFlow"
estimated_time: "2–3 h"
---

# Day 77 — Project day: harden TaskFlow

> **Today's outcome:** A tested, secure, accessible TaskFlow with green CI and a documented security review.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is the week that turns a working app into one you would trust with real users.

## Learn (45–60 min)

- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [Playwright intro](https://playwright.dev/docs/intro)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Fix every critical and high finding from Day 74–75.
2. Add the integration and E2E tests from Days 72–73 to CI.
3. Run a keyboard and screen-reader pass; fix labels, focus, and announcements.
4. Run Lighthouse and fix the largest performance regression.
5. Update the README with the security posture, test commands, and known limitations.

## Deliverable

A hardened TaskFlow with green CI, a security note, and a11y fixes.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Are all critical findings closed with evidence?
2. Does CI fail when a test fails?
3. Can you complete the core flow with a keyboard only?

## Common pitfalls

- Do not start new features during hardening week. Fix, test, document, and stop.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Ask a peer to pen-test the app for 30 minutes and triage what they find.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 76](day-76.md) · [Week 11](../weeks/week-11.md) · [Day 78 →](day-78.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
