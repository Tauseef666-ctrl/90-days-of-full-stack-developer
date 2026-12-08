---
day: 78
week: 12
phase: "Production"
title: "Docker fundamentals"
estimated_time: "2–3 h"
---

# Day 78 — Docker fundamentals

> **Today's outcome:** A multi-stage Dockerfile that builds and runs the app as a non-root user.

[Week 12 overview](../weeks/week-12.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Containers make your app reproducible. If it runs in your container, it runs on the server.

## Learn (45–60 min)

- [Docker get started](https://docs.docker.com/get-started/)
- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [Node.js Learn](https://nodejs.org/en/learn)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Write a multi-stage Dockerfile: install dependencies, build, then copy only the production output.
2. Add a `.dockerignore` for `node_modules`, `.next`, `.env`, and test artifacts.
3. Run as a non-root user and add a `HEALTHCHECK`.
4. Build and run: `docker build -t taskflow .` and `docker run --env-file .env -p 3000:3000 taskflow`.
5. Compare image size before and after multi-stage; record both.

## Deliverable

A working Dockerfile, a running container, and an image-size comparison.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between an image and a container?
2. Why does layer order matter for caching?
3. Why should the container not run as root?

## Common pitfalls

- Do not copy `.env` into the image. Secrets in a layer remain in the image history even if a later layer deletes them.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Switch the runtime stage to a distroless or slim image and compare size and attack surface.

## Journal prompt

> What question are you taking into tomorrow?

---

**Navigation:** [← Day 77](day-77.md) · [Week 12](../weeks/week-12.md) · [Day 79 →](day-79.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
