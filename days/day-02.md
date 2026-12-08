---
day: 2
week: 1
phase: "Foundations"
title: "Set up a professional developer environment"
estimated_time: "2–3 h"
---

# Day 2 — Set up a professional developer environment

> **Today's outcome:** Node, Git, VS Code, and browser DevTools are installed and verified, and your shell is comfortable.

[Week 1 overview](../weeks/week-01.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Most early frustration is environment friction. Fix it once, then spend your energy on code.

## Learn (45–60 min)

- [Node.js downloads](https://nodejs.org/en/download)
- [Pro Git — the free book](https://git-scm.com/book/en/v2)
- [Chrome DevTools docs](https://developer.chrome.com/docs/devtools/)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Install `nvm`, then install the current Node LTS: `nvm install --lts` and `nvm use --lts`.
2. Verify: `node -v`, `npm -v`, `git --version`. Write the versions in your note.
3. Configure Git: `git config --global user.name` and `user.email`. Set `init.defaultBranch main`.
4. Install VS Code extensions: ESLint, Prettier, Tailwind CSS IntelliSense, GitLens, Error Lens, and Live Server.
5. Practice ten terminal commands: `pwd`, `ls`, `cd`, `mkdir`, `touch`, `cp`, `mv`, `rm`, `cat`, and `grep`.

## Deliverable

A short `docs/environment.md` in your notes listing every installed version and one command you will use daily.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What problem does `nvm` solve?
2. What is the difference between `git config --global` and `git config --local`?
3. Why should `node_modules` never be committed?

## Common pitfalls

- Do not install Node from a random PPA or an old installer. Use `nvm` so you can switch versions per project. On Windows, use WSL2.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `.nvmrc` file with your Node major version and confirm `nvm use` reads it.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 1](day-01.md) · [Week 1](../weeks/week-01.md) · [Day 3 →](day-03.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
