---
day: 54
week: 8
phase: "Backend"
title: "Authentication and authorization"
estimated_time: "2–3 h"
---

# Day 54 — Authentication and authorization

> **Today's outcome:** A secure register/login/logout flow with hashed passwords, sessions, and ownership checks.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Auth is the most commonly botched feature in side projects. Getting it right is a hiring signal.

## Learn (45–60 min)

- [Better Auth docs](https://www.better-auth.com/docs)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [MDN — Document.cookie](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add a register/login/logout flow. If you use Better Auth, let it own the user/session tables and password hashing; if you implement auth manually, use Argon2id.
2. Never log or return a password hash, and never store plain-text passwords.
3. Set session cookies with `httpOnly`, `secure`, `sameSite=lax`, and an expiry.
4. Protect routes with middleware and check ownership in every query.
5. Write tests for: valid login, wrong password, missing session, and another user's resource.

## Deliverable

A working auth flow with session cookies and ownership tests.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between authentication and authorization?
2. Why is `httpOnly` important for a session cookie?
3. What is an IDOR vulnerability, and how do you prevent it?

## Common pitfalls

- Do not store JWTs in `localStorage`, and do not trust a user ID sent by the client. Read it from the verified session.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `member` and `admin` role with a permission matrix and tests.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 53](day-53.md) · [Week 8](../weeks/week-08.md) · [Day 55 →](day-55.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
