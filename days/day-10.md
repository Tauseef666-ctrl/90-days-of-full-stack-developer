---
day: 10
week: 2
phase: "Foundations"
title: "CSS fundamentals: cascade, specificity, box model"
estimated_time: "2–3 h"
---

# Day 10 — CSS fundamentals: cascade, specificity, box model

> **Today's outcome:** A styled profile page you can debug with DevTools instead of guessing.

[Week 2 overview](../weeks/week-02.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Most CSS frustration comes from not understanding why a rule wins. The cascade is the rulebook.

## Learn (45–60 min)

- [MDN — CSS styling basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics)
- [web.dev — Learn CSS](https://web.dev/learn/css)
- [CSS Diner](https://flukeout.github.io/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create `styles.css` and link it. Add a small reset: `box-sizing: border-box`, margin reset, and a base font.
2. Style the page with element, class, and descendant selectors. Predict which rule wins before you refresh.
3. Use DevTools to inspect the box model, computed styles, and the cascade for one element.
4. Complete CSS Diner through level 15.
5. Write a note explaining specificity with one example from your own CSS.

## Deliverable

A styled page plus a written explanation of three cascade decisions you made.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the specificity of `.card p` versus `#intro p`?
2. What does `box-sizing: border-box` change?
3. Why does source order matter when specificity is equal?

## Common pitfalls

- Avoid `!important`. It wins the argument and loses the maintainable stylesheet. Fix the selector instead.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Refactor one section to use a BEM-style class naming convention.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 9](day-09.md) · [Week 2](../weeks/week-02.md) · [Day 11 →](day-11.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
