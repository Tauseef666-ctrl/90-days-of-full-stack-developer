---
day: 29
week: 5
phase: "Frontend"
title: "Modules, npm, and Vite"
estimated_time: "2–3 h"
---

# Day 29 — Modules, npm, and Vite

> **Today's outcome:** The quiz app split into ES modules and built with Vite.

[Week 5 overview](../weeks/week-05.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Real projects are many files. Modules and a bundler are how JavaScript scales beyond a single script.

## Learn (45–60 min)

- [javascript.info — Modules](https://javascript.info/modules)
- [npm docs](https://docs.npmjs.com/)
- [Vite guide](https://vite.dev/guide/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Split the quiz into `data.js`, `state.js`, `render.js`, and `main.js` with named exports.
2. Initialize a Vite project (`npm create vite@latest`) and move the code into `src/`.
3. Add npm scripts: `dev`, `build`, and `preview`. Run all three.
4. Add one small dependency (for example `canvas-confetti`) and inspect how it is imported and bundled.
5. Run `npm run build` and open the output with `npm run preview`.

## Deliverable

A modular Vite app with a production build that runs from `dist/`.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a default export and a named export?
2. What does `npm run build` produce that `npm run dev` does not?
3. Why should `node_modules` be gitignored but `package-lock.json` committed?

## Common pitfalls

- Do not commit `node_modules` or the `dist/` folder if your host builds for you. Commit the lockfile.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a second entry point or a small library module and inspect the bundle output.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 28](day-28.md) · [Week 5](../weeks/week-05.md) · [Day 30 →](day-30.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
