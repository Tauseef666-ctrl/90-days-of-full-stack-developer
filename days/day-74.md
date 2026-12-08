---
day: 74
week: 11
phase: "Production"
title: "The OWASP Top 10 in your own app"
estimated_time: "2–3 h"
---

# Day 74 — The OWASP Top 10 in your own app

> **Today's outcome:** A threat model and three real vulnerabilities found and fixed in TaskFlow.

[Week 11 overview](../weeks/week-11.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Security is not a checklist you run at the end. It is a set of habits applied while building.

## Learn (45–60 min)

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Map each OWASP category to a place in TaskFlow where it could occur.
2. Test for broken access control: change a task ID in a request and confirm you get a 403/404.
3. Test for XSS: submit a task title containing a script tag and inspect how it is rendered.
4. Test for CSRF: check the `SameSite` cookie setting and the Server Action origin checks.
5. Fix three findings and write a short security review with evidence.

## Deliverable

A threat model, three fixed vulnerabilities, and a security review note.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between stored, reflected, and DOM XSS?
2. How does `SameSite=Lax` reduce CSRF risk?
3. Why is server-side authorization the only real access control?

## Common pitfalls

- Do not sanitize on the client only. An attacker can call your API directly; every check must exist on the server.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Complete three PortSwigger Academy labs on access control and XSS.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 73](day-73.md) · [Week 11](../weeks/week-11.md) · [Day 75 →](day-75.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
