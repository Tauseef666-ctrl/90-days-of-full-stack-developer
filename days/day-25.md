---
day: 25
week: 4
phase: "Frontend"
title: "The DOM: selection, events, and rendering"
estimated_time: "2–3 h"
---

# Day 25 — The DOM: selection, events, and rendering

> **Today's outcome:** An interactive task list that adds, completes, and removes items from the DOM.

[Week 4 overview](../weeks/week-04.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Before React, you need to feel the DOM's manual bookkeeping. That pain explains why components exist.

## Learn (45–60 min)

- [MDN — DOM scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting)
- [javascript.info — The document](https://javascript.info/document)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a form with an input and a list. On submit, create a new `li` with a checkbox and a delete button.
2. Use `addEventListener` and event delegation on the list instead of one listener per item.
3. Use `textContent` for user input, never `innerHTML`.
4. Add a filter (all/active/completed) that re-renders from a single source of truth.
5. Write a `render()` function that clears and rebuilds the list from state.

## Deliverable

A working DOM task list with add, toggle, delete, and filter.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is event delegation and why is it useful?
2. Why is `innerHTML` dangerous with user input?
3. What does `event.preventDefault()` do?

## Common pitfalls

- Storing state in the DOM (reading text from elements) instead of a JavaScript array makes every feature harder.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add drag-to-reorder with the HTML Drag and Drop API, then note what was awkward.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Day 24](day-24.md) · [Week 4](../weeks/week-04.md) · [Day 26 →](day-26.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
