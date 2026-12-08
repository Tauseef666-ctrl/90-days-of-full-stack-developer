---
day: 6
week: 1
phase: "Foundations"
title: "Accessibility foundations"
estimated_time: "2–3 h"
---

# Day 6 — Accessibility foundations

> **Today's outcome:** A keyboard-navigable profile page with a documented accessibility audit and fixes.

[Week 1 overview](../weeks/week-01.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Accessibility is not a feature for a minority. It is the baseline of professional HTML, and it makes your site better for everyone.

## Learn (45–60 min)

- [MDN — Accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility)
- [A11y Project checklist](https://www.a11yproject.com/checklist/)
- [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Navigate the entire page with Tab, Shift+Tab, Enter, and Space. Fix anything that traps or loses focus.
2. Add a skip link as the first focusable element: `Skip to main content`.
3. Check color contrast with DevTools or the WebAIM contrast checker. Aim for 4.5:1 on body text.
4. Add visible `:focus-visible` styles. Never remove the focus outline without a replacement.
5. Write `notes/day-06-a11y.md`: what you tested, what failed, what you fixed, what remains.

## Deliverable

A keyboard-tested page, a skip link, visible focus states, and a short audit note.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. Why is a `button` better than a clickable `div`?
2. What does a screen reader announce for a landmark?
3. What contrast ratio does WCAG AA require for normal text?

## Common pitfalls

- Removing `outline: none` without a replacement makes the page unusable for keyboard users. Fix the style, do not delete it.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Test with VoiceOver (macOS), NVDA (Windows), or Orca (Linux) and note one confusing announcement.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 5](day-05.md) · [Week 1](../weeks/week-01.md) · [Day 7 →](day-07.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
