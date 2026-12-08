---
day: 5
week: 1
phase: "Foundations"
title: "Links, images, lists, and file paths"
estimated_time: "2–3 h"
---

# Day 5 — Links, images, lists, and file paths

> **Today's outcome:** A profile page with working navigation, optimized images, and correct relative paths.

[Week 1 overview](../weeks/week-01.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Broken links and images are the most common beginner bug. File paths are a core web skill, not a detail.

## Learn (45–60 min)

- [MDN — Structuring content with HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)
- [MDN — Images in HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Add a project card for each project: image, title, one-line description, and a link to the repo.
2. Use relative paths (`./images/avatar.jpg`, `../index.html`) and verify every link in the browser.
3. Give every image explicit `width` and `height` attributes to prevent layout shift.
4. Write meaningful `alt` text. Use `alt=""` only for purely decorative images.
5. Add a `figure` and `figcaption` for your profile photo, and a list for your skills.

## Deliverable

A profile page with at least three project cards, working links, and optimized images.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a relative and an absolute URL?
2. When is `alt=""` correct?
3. Why do images need `width` and `height` attributes?

## Common pitfalls

- Do not use a table for layout, and do not ship a 4 MB photo. Compress images with Squoosh before committing.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a responsive image with `srcset` and `sizes`, then resize the browser to see it switch.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 4](day-04.md) · [Week 1](../weeks/week-01.md) · [Day 6 →](day-06.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
