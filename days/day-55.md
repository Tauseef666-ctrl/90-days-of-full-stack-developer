---
day: 55
week: 8
phase: "Backend"
title: "Uploads, email, rate limits, and hardening"
estimated_time: "2–3 h"
---

# Day 55 — Uploads, email, rate limits, and hardening

> **Today's outcome:** An API with safe file uploads, transactional email, rate limiting, and security headers.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

These are the unglamorous features every real backend needs, and the ones most likely to be insecure.

## Learn (45–60 min)

- [Multer](https://github.com/expressjs/multer)
- [Resend docs](https://resend.com/docs)
- [express-rate-limit](https://express-rate-limit.mintlify.app/)
- [Helmet](https://helmetjs.github.io/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add an avatar upload with a size limit, an allowlist of MIME types, and a generated filename.
2. Send a welcome email with Resend in test mode; keep the API key server-side.
3. Rate-limit login and password-reset endpoints by IP and by account.
4. Configure Helmet, a restrictive CORS policy, and a request body size limit.
5. Write an abuse-case checklist: large files, wrong types, repeated login attempts, spoofed origin.

## Deliverable

A hardened API with uploads, email, rate limits, and a security checklist.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is checking the file extension not enough?
2. What is the difference between rate limiting by IP and by user?
3. Why should CORS not be `*` for an authenticated API?

## Common pitfalls

- Do not trust the client's `Content-Type`. Validate the file signature and store uploads outside the web root.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Resize uploaded images server-side and strip EXIF metadata.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 54](day-54.md) · [Week 8](../weeks/week-08.md) · [Day 56 →](day-56.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
