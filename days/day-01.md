---
day: 1
week: 1
phase: "Foundations"
title: "How the web works & your first page"
estimated_time: "2–3 h"
---

# Day 1 — How the web works & your first page

> **Today's outcome:** You can explain the request/response cycle and have a valid HTML page running on a local server.

[Week 1 overview](../weeks/week-01.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Every framework sits on top of HTTP and HTML. Understanding the layer below makes debugging faster for the next 89 days.

## Learn (45–60 min)

- [MDN — How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [MDN — Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create a folder called `90-days` and inside it `day-01`.
2. Create `index.html` with `<!doctype html>`, `html`, `head`, `body`, one `h1`, and two paragraphs about why you are learning full stack.
3. Start a local server: `python3 -m http.server 8000` (or the VS Code Live Server extension) and open `http://localhost:8000`.
4. Open DevTools, inspect the page, and find the `html`, `head`, and `body` elements in the Elements panel.
5. Write `notes/day-01.md` from the template: what you built, one thing that surprised you, one question.

## Deliverable

A valid `index.html` served over `http://localhost`, plus your first daily note.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between a client and a server?
2. What does DNS do before the browser can send an HTTP request?
3. Why is `<!doctype html>` required at the top of the file?

## Common pitfalls

- Opening the file directly with `file://` hides path and CORS behavior you will meet later. Start a local server from day one.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

View the source of a site you admire and identify its `header`, `nav`, `main`, and `footer` landmarks.

## Journal prompt

> What did you build today, and what broke first?

---

**Navigation:** [← Start](../README.md) · [Week 1](../weeks/week-01.md) · [Day 2 →](day-02.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
