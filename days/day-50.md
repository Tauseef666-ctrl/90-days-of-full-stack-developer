---
day: 50
week: 8
phase: "Backend"
title: "The Node.js runtime"
estimated_time: "2–3 h"
---

# Day 50 — The Node.js runtime

> **Today's outcome:** A small CLI that reads and writes JSON, accepts arguments, and exits with useful codes.

[Week 8 overview](../weeks/week-08.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Node is JavaScript outside the browser. Understanding modules, the file system, and process behavior is the backend foundation.

## Learn (45–60 min)

- [Node.js Learn](https://nodejs.org/en/learn)
- [Node.js fs module](https://nodejs.org/api/fs.html)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a Node project with `type: module` and run a file with `node src/index.js`.
2. Build a CLI that accepts `--file` and `--add` arguments via `process.argv`.
3. Read and write JSON with `fs/promises`; handle missing files and invalid JSON.
4. Use `process.env` for configuration and `process.exitCode` for failures.
5. Add npm scripts for `start`, `dev`, and `test`.

## Deliverable

A working CLI with argument parsing, file persistence, and error handling.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between CommonJS and ES modules?
2. Why prefer `fs/promises` over `fs.readFileSync` in a server?
3. What does a non-zero exit code signal to a shell or CI?

## Common pitfalls

- Do not use synchronous file APIs in request handlers. They block the event loop for every user.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `--help` flag and colored output without adding a dependency.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 49](day-49.md) · [Week 8](../weeks/week-08.md) · [Day 51 →](day-51.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
