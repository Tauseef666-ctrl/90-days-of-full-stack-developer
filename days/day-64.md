---
day: 64
week: 10
phase: "Full stack"
title: "Next.js 16 App Router foundations"
estimated_time: "2–3 h"
---

# Day 64 — Next.js 16 App Router foundations

> **Today's outcome:** A Next.js app with layouts, pages, links, images, fonts, metadata, and error boundaries.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Next.js is the most common full-stack React framework. The App Router changes how you think about server and client.

## Learn (45–60 min)

- [Next.js Learn](https://nextjs.org/learn)
- [Next.js App Router docs](https://nextjs.org/docs/app)
- [Next.js routing](https://nextjs.org/docs/app/building-your-application/routing)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a Next.js 16 app with TypeScript, Tailwind, and the `src/` directory.
2. Build a root layout, a dashboard layout, and three pages with `Link` navigation.
3. Use `next/image` and `next/font`; add metadata for title, description, and OG image.
4. Add `loading.tsx`, `error.tsx`, and `not-found.tsx`.
5. Run `next build` and fix any server/client boundary errors.

## Deliverable

A Next.js app shell with nested layouts, metadata, and error boundaries.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a layout and a template?
2. When does a component need `"use client"`?
3. What does file-based routing mean in the App Router?

## Common pitfalls

- Do not add `"use client"` to every file. Start with Server Components and push client boundaries to the leaves.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a route group for `(marketing)` and `(app)` with different layouts.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 63](day-63.md) · [Week 10](../weeks/week-10.md) · [Day 65 →](day-65.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
