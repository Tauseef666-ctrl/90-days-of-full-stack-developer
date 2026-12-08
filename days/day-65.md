---
day: 65
week: 10
phase: "Full stack"
title: "Server Components, streaming, and caching"
estimated_time: "2–3 h"
---

# Day 65 — Server Components, streaming, and caching

> **Today's outcome:** A dashboard that fetches on the server, streams with Suspense, and revalidates correctly.

[Week 10 overview](../weeks/week-10.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Server Components are the core architectural shift in modern Next.js. They change what ships to the browser.

## Learn (45–60 min)

- [Next.js server and client components](https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns)
- [Next.js App Router docs](https://nextjs.org/docs/app)
- [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Fetch data in a Server Component and render it without a client-side loading spinner.
2. Wrap a slow section in `Suspense` with a skeleton fallback and observe streaming.
3. Add `loading.tsx` and `error.tsx` for the route segment.
4. Use `revalidatePath` or `revalidateTag` after a mutation and verify the fresh data.
5. Explain what is in the RSC payload versus the client bundle.

## Deliverable

A streamed, server-rendered dashboard with explicit cache behavior.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What can a Server Component do that a Client Component cannot?
2. Why can you not pass a function to a Client Component?
3. What is the difference between static and dynamic rendering?

## Common pitfalls

- Do not pass secrets or database clients into Client Components. Only serializable data crosses the boundary.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `Suspense` boundary around a personalized section and compare the streamed HTML.

## Journal prompt

> What would you do differently if you started today's task again?

---

**Navigation:** [← Day 64](day-64.md) · [Week 10](../weeks/week-10.md) · [Day 66 →](day-66.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
