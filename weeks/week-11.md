---
week: 11
phase: "Production"
theme: "Testing, security & code quality"
days: "71–77"
deliverable: "Hardened, tested MVP"
---

# Week 11 — Testing, security & code quality

> **Goal:** Make TaskFlow trustworthy: tested at the right levels, hardened, accessible, and consistent.

**Days:** 71–77 · **Phase:** Production · **Deliverable:** Hardened, tested MVP

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Choose the right test level for each kind of confidence.
- Write isolated integration tests with a real database.
- Write a small, reliable Playwright suite for critical journeys.
- Find and fix common OWASP vulnerabilities in your own code.
- Enforce lint, formatting, and strict types in CI.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [71](../days/day-71.md) | Testing strategy: what to test and what not to | A written test plan with confidence goals, coverage targets, and a CI time budget. |
| [72](../days/day-72.md) | Integration tests with a real database | An isolated integration suite that tests auth, ownership, validation, and database behavior. |
| [73](../days/day-73.md) | End-to-end tests with Playwright | A critical user journey that passes locally and in CI, with traces on failure. |
| [74](../days/day-74.md) | The OWASP Top 10 in your own app | A threat model and three real vulnerabilities found and fixed in TaskFlow. |
| [75](../days/day-75.md) | Authorization, secrets, and security headers | A permission matrix, a Content Security Policy, and a secret-rotation plan. |
| [76](../days/day-76.md) | Code quality: lint, format, and strict types | A clean lint and typecheck, a formatting standard, and a review checklist the whole repo follows. |
| [77](../days/day-77.md) | Project day: harden TaskFlow | A tested, secure, accessible TaskFlow with green CI and a documented security review. |

## Weekly deliverable

**Hardened, tested MVP.** By the end of Day 77, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [Vitest guide](https://vitest.dev/guide/)
- [Playwright intro](https://playwright.dev/docs/intro)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [ESLint docs](https://eslint.org/docs/latest/)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. What is the testing trophy, and why does it favor integration tests?
2. How do you isolate integration tests from each other?
3. What is the difference between stored and reflected XSS?
4. What does a Content Security Policy actually protect against?

## Checklist

- [ ] Critical journeys have E2E coverage; logic has unit coverage.
- [ ] No high-severity security finding remains open.
- [ ] The app passes a keyboard-only walkthrough.
- [ ] Lint, format, and typecheck pass with zero errors.
- [ ] CI fails when any of the above fails.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 10](week-10.md) · [Curriculum](../CURRICULUM.md) · [Week 12 →](week-12.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
