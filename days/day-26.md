---
day: 26
week: 4
phase: "Frontend"
title: "Forms, validation, and localStorage"
estimated_time: "2–3 h"
---

# Day 26 — Forms, validation, and localStorage

> **Today's outcome:** A persisted task app that survives a page reload and handles bad stored data.

[Week 4 overview](../weeks/week-04.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Persistence turns a demo into a tool. Storage is also where many privacy and security mistakes happen.

## Learn (45–60 min)

- [MDN — localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN — Web forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)
- [MDN — IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Serialize your task array to JSON and save it under a versioned key (`tasks:v1`).
2. Load it on startup with `try/catch` and fall back to an empty list if parsing fails.
3. Add inline validation: empty title, title over 120 characters, duplicate title warning.
4. Add a theme toggle that persists the choice and respects `prefers-color-scheme` by default.
5. Add an export button that downloads the tasks as a JSON file.

## Deliverable

A persisted task app with validation, safe parsing, and export.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What are the size limits and security properties of `localStorage`?
2. Why should the storage key be versioned?
3. Why is `localStorage` a bad place for session tokens?

## Common pitfalls

- Do not store secrets or auth tokens in `localStorage`. It is readable by any script on the page.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Move the tasks to IndexedDB and compare the API ergonomics with `localStorage`.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 25](day-25.md) · [Week 4](../weeks/week-04.md) · [Day 27 →](day-27.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
