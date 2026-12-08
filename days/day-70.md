---
day: 70
week: 10
phase: "Full stack"
title: "Project day: deploy the SaaS MVP"
estimated_time: "2–3 h"
---

# Day 70 — Project day: deploy the SaaS MVP

> **Today's outcome:** TaskFlow live on a public URL with auth, a database, and a working test payment.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

A deployed MVP is the difference between a portfolio claim and evidence.

## Learn (45–60 min)

- [Next.js Learn](https://nextjs.org/learn)
- [Stripe docs](https://docs.stripe.com/)
- [Vercel deployments](https://vercel.com/docs/deployments/overview)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Deploy to Vercel (or Render) with a managed Postgres and every environment variable set in the host.
2. Run migrations against the production database and seed a demo account.
3. Test signup, login, create project, create task, upgrade, and logout on the live URL.
4. Record a 2-minute demo and write the README with the live link and screenshots.
5. Complete the Week 10 review and update `PROGRESS.md`.

## Deliverable

A live TaskFlow MVP, a demo recording, and a Week 10 review.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Does the live app work with a brand-new account?
2. Are secrets set in the host, not committed?
3. Did you test the Stripe webhook in the deployed environment?

## Common pitfalls

- Do not deploy without running migrations first. A running app against an old schema produces confusing 500s.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a custom domain and verify HTTPS, OG metadata, and the sitemap.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 69](day-69.md) · [Week 10](../weeks/week-10.md) · [Day 71 →](day-71.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
