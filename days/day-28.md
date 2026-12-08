---
day: 28
week: 4
phase: "Frontend"
title: "Project day: ship the quiz app"
estimated_time: "2–3 h"
---

# Day 28 — Project day: ship the quiz app

> **Today's outcome:** A deployed quiz app with scoring, a timer, keyboard support, and edge-case handling.

[Week 4 overview](../weeks/week-04.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

This is your first real interactive product. It combines state, DOM, events, storage, and accessibility.

## Learn (45–60 min)

- [MDN — DOM scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting)
- [MDN — Accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility)
- [GitHub Pages](https://pages.github.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Build a quiz with at least 8 questions, one at a time, with immediate feedback and a final score.
2. Add a 30-second timer per question, clear intervals on unmount/restart, and handle timeouts.
3. Make it keyboard-accessible: focus the first answer, arrow keys or Tab between answers, Enter to submit.
4. Add a restart flow and persist the best score in `localStorage`.
5. Deploy, write the README, and complete the Week 4 review.

## Deliverable

A live quiz app, a README with a screenshot, and a Week 4 review.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Where is the single source of truth for quiz state?
2. What happens if the timer is not cleared on restart?
3. Can you complete the quiz with the keyboard only?

## Common pitfalls

- Do not leave `setInterval` running after a question ends. It causes double-advances and phantom timers.
- Treating the project day as optional. The deliverable, the deploy, and the review are the week.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add question categories, a progress bar, and a review screen showing correct answers.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 27](day-27.md) · [Week 4](../weeks/week-04.md) · [Day 29 →](day-29.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
