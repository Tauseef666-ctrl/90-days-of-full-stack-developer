---
day: 80
week: 12
phase: "Production"
title: "GitHub Actions: a real CI pipeline"
estimated_time: "2–3 h"
---

# Day 80 — GitHub Actions: a real CI pipeline

> **Today's outcome:** A CI workflow that installs, lints, typechecks, tests, builds, and caches dependencies.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

CI is the safety net that lets you move fast without breaking main. It is also a hiring signal.

## Learn (45–60 min)

- [GitHub Actions docs](https://docs.github.com/en/actions)
- [GitHub Actions — building and testing Node.js](https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create `.github/workflows/ci.yml` triggered on pull requests and pushes to `main`.
2. Add steps: checkout, setup Node 26 with pnpm cache, install, lint, typecheck, test, build.
3. Upload the test report or coverage as an artifact.
4. Add a matrix for Node 26 and the next LTS if you want compatibility coverage.
5. Protect `main`: require the CI check before merging.

## Deliverable

A green CI workflow with caching, artifacts, and a protected main branch.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a workflow, a job, and a step?
2. How does dependency caching work in `actions/setup-node`?
3. Why should CI use `npm ci` or a frozen lockfile install?

## Common pitfalls

- Do not put secrets in workflow files. Use GitHub Actions secrets and least-privilege `permissions`.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Extract the CI steps into a reusable workflow and call it from a second workflow.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 79](day-79.md) · [Week 12](../weeks/week-12.md) · [Day 81 →](day-81.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
