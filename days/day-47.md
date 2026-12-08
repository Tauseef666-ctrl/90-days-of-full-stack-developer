---
day: 47
week: 7
phase: "Frontend"
title: "Styling and accessible components with shadcn/ui"
estimated_time: "2–3 h"
---

# Day 47 — Styling and accessible components with shadcn/ui

> **Today's outcome:** A polished dashboard shell with theme tokens, accessible primitives, and dark mode.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

You will be judged on UI craft as much as code. Accessible primitives let you move fast without breaking keyboard users.

## Learn (45–60 min)

- [Tailwind CSS docs](https://tailwindcss.com/docs)
- [shadcn/ui docs](https://ui.shadcn.com/docs)
- [web.dev — Learn Accessibility](https://web.dev/learn/accessibility)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Set up shadcn/ui and add Button, Dialog, DropdownMenu, and Toast.
2. Wire the theme tokens to your design system and test light and dark modes.
3. Build a responsive dashboard shell: sidebar on desktop, drawer on mobile.
4. Inspect the Radix primitives underneath and identify the accessibility features.
5. Test the dialog and dropdown with the keyboard only.

## Deliverable

A styled app shell with accessible dialogs, menus, and toasts.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What does shadcn/ui give you that a component library does not?
2. How does Radix handle focus trapping?
3. Where do your theme tokens live in Tailwind 4?

## Common pitfalls

- Do not fight the component library with `!important` overrides. Change the tokens or compose the primitive.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a command palette with keyboard shortcuts and a focus trap.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 46](day-46.md) · [Week 7](../weeks/week-07.md) · [Day 48 →](day-48.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
