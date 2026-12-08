---
day: 75
week: 11
phase: "Production"
title: "Authorization, secrets, and security headers"
estimated_time: "2–3 h"
---

# Day 75 — Authorization, secrets, and security headers

> **Today's outcome:** A permission matrix, a Content Security Policy, and a secret-rotation plan.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Most breaches are boring: an over-privileged token, a leaked key, or a missing check. Boring defenses work.

## Learn (45–60 min)

- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [MDN — Web security](https://developer.mozilla.org/en-US/docs/Web/Security)
- [MDN — Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
- [Helmet](https://helmetjs.github.io/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write a permission matrix: resource, action, owner, member, admin, anonymous.
2. Add a reusable `requireOwnership` helper and use it in every data access path.
3. Add security headers: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
4. Audit `.env` files and git history for secrets; rotate anything that was ever committed.
5. Run `npm audit` and triage the results instead of blindly running `audit fix`.

## Deliverable

A permission matrix, hardened headers, and a secret-rotation checklist.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What does a Content Security Policy actually block?
2. Why is `unsafe-inline` a weakness in a CSP?
3. What should you do first if a secret is committed?

## Common pitfalls

- Do not set a broad CORS policy to make an error go away. Allow only the origins that need access.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add CSP reporting and inspect the reports for a week.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 74](day-74.md) · [Week 11](../weeks/week-11.md) · [Day 76 →](day-76.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
