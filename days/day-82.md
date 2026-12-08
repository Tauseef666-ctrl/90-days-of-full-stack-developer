---
day: 82
week: 12
phase: "Production"
title: "Observability: logs, errors, and alerts"
estimated_time: "2–3 h"
---

# Day 82 — Observability: logs, errors, and alerts

> **Today's outcome:** Structured logs, error tracking, a health check, and one meaningful alert.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

You cannot fix what you cannot see. Production without observability is guessing with extra steps.

## Learn (45–60 min)

- [Sentry docs](https://docs.sentry.io/)
- [OpenTelemetry docs](https://opentelemetry.io/docs/)
- [Node.js Learn](https://nodejs.org/en/learn)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add Sentry (or an equivalent) with environment, release, and user context.
2. Emit structured JSON logs with request ID, route, status, and duration; redact PII.
3. Add `/api/health` that checks the database and returns 200 or 503.
4. Set up an uptime monitor and one alert for error rate or latency.
5. Trigger a test error and follow it from alert to log to stack trace.

## Deliverable

A monitored app with a tested alert path and a redaction policy.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between logs, metrics, and traces?
2. Why should logs be structured?
3. What should never appear in an error report?

## Common pitfalls

- Do not log passwords, tokens, cookies, or full request bodies. Redact before sending to any provider.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add an OpenTelemetry trace across a Server Action and a database query.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 81](day-81.md) · [Week 12](../weeks/week-12.md) · [Day 83 →](day-83.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
