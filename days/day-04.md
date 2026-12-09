---
day: 4
week: 1
phase: "Foundations"
title: "Git, GitHub, and your first real commits"
estimated_time: "2–3 h"
---

# Day 4 — Git, GitHub, and your first real commits

> **Today's outcome:** A public GitHub repo with a README and at least three meaningful commits.

[Week 1 overview](../weeks/week-01.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Version control is non-negotiable. A clean commit history is also a public record of how you think.

## Learn (45–60 min)

- [Pro Git — the free book](https://git-scm.com/book/en/v2)
- [GitHub Skills](https://skills.github.com/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. `git init` in your project, create a `.gitignore` (include `node_modules/`, `.env`, `.DS_Store`), and commit the initial page.
2. Create a public GitHub repo named `90-days-of-full-stack-developer` and push `main`.
3. Make three separate commits: semantic skeleton, content, and styles. Write imperative messages (`add profile sections`).
4. Write a README with what the repo is, how to view it, and what you are learning.
5. Practice: `git status`, `git diff`, `git log --oneline`, `git restore`, and `git stash`.

## Deliverable

A public repo URL with a README and a readable three-commit history.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between `git add` and `git commit`?
2. What does `git push` do that `git commit` does not?
3. How do you undo an unstaged change to one file?

## Common pitfalls

- Never commit `.env`, `node_modules`, or editor junk. Once a secret is pushed, assume it is compromised and rotate it.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Set up SSH keys and switch your remote from HTTPS to SSH.

## Journal prompt

> Which line of code are you least confident about, and why?

---

**Navigation:** [← Day 3](day-03.md) · [Week 1](../weeks/week-01.md) · [Day 5 →](day-05.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
