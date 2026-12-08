---
day: 20
week: 3
phase: "Foundations"
title: "Web performance and image strategy"
estimated_time: "2–3 h"
---

# Day 20 — Web performance and image strategy

> **Today's outcome:** A Lighthouse mobile score of 95+ with optimized images, fonts, and loading behavior.

[Week 3 overview](../weeks/week-03.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Performance is a feature. Every 100 ms of delay costs conversions, and Core Web Vitals are a ranking signal.

## Learn (45–60 min)

- [web.dev — Learn Performance](https://web.dev/learn/performance)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [Squoosh](https://squoosh.app/)
- [Lighthouse overview](https://developer.chrome.com/docs/lighthouse/overview)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Run Lighthouse in mobile mode on your deployed page and record LCP, CLS, and INP.
2. Compress images to WebP or AVIF and serve them at the right size with `srcset` and `sizes`.
3. Lazy-load images below the fold, but never the hero image.
4. Self-host or preload the main font, use `font-display: swap`, and subset if possible.
5. Re-run Lighthouse and write a before/after table in your README.

## Deliverable

A performance report with before/after metrics and the fixes that mattered.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What do LCP, CLS, and INP measure?
2. Why does lazy-loading the hero image hurt LCP?
3. How do explicit image dimensions prevent layout shift?

## Common pitfalls

- Do not chase a perfect score by hiding content or delaying nothing. Optimize the real user experience, not the audit.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a preload hint for the hero image and measure the LCP difference.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 19](day-19.md) · [Week 3](../weeks/week-03.md) · [Day 21 →](day-21.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
