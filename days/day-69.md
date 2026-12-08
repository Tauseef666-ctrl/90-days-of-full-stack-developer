---
day: 69
week: 10
phase: "Full stack"
title: "Payments with Stripe"
estimated_time: "2–3 h"
---

# Day 69 — Payments with Stripe

> **Today's outcome:** A test-mode checkout, a verified webhook, and a server-enforced plan limit.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Payments are how a project becomes a business. They are also a security boundary: never trust the client about a plan.

## Learn (45–60 min)

- [Stripe Checkout](https://docs.stripe.com/payments/checkout)
- [Stripe webhooks](https://docs.stripe.com/webhooks)
- [Stripe docs](https://docs.stripe.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a product and a recurring price in Stripe test mode.
2. Add a checkout route that creates a session for the logged-in user.
3. Build a webhook route that verifies the signature and updates the subscription in the database.
4. Add a billing page showing the current plan and a customer-portal link.
5. Enforce the free-plan limit in the server action that creates projects.

## Deliverable

A working test payment that upgrades the account and unlocks the paid feature.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why must the webhook verify the Stripe signature?
2. What makes a webhook handler idempotent?
3. Where is the plan checked when a project is created?

## Common pitfalls

- Never trust a `plan` value sent from the client. Read the subscription from your database, updated only by verified webhooks.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add Stripe test clocks to simulate renewal, cancellation, and payment failure.

## Journal prompt

> What assumption did you make today that turned out to be wrong?

---

**Navigation:** [← Day 68](day-68.md) · [Week 10](../weeks/week-10.md) · [Day 70 →](day-70.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
