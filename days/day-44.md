---
day: 44
week: 7
phase: "Frontend"
title: "Server state with TanStack Query"
estimated_time: "2–3 h"
---

# Day 44 — Server state with TanStack Query

> **Today's outcome:** A CRUD UI with cached queries, mutations, invalidation, and optimistic updates.

[Week 7 overview](../weeks/week-07.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Server state is not client state. Caching, refetching, and invalidation are hard; a library gets them right.

## Learn (45–60 min)

- [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Set up `QueryClientProvider` and the React Query DevTools.
2. Build `useQuery` calls for a list and a detail view with stable query keys.
3. Add `useMutation` for create, update, and delete; invalidate the affected queries.
4. Implement an optimistic toggle with rollback on error.
5. Tune `staleTime` and explain your choice.

## Deliverable

A CRUD UI backed by TanStack Query with optimistic updates and rollback.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. What is the difference between `staleTime` and garbage collection time?
2. Why are query keys arrays?
3. When should you invalidate versus set query data directly?

## Common pitfalls

- Do not copy server data into `useState` and treat it as the source of truth. Let the query cache own it.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add an infinite query with a `load more` button and preserve scroll position.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 43](day-43.md) · [Week 7](../weeks/week-07.md) · [Day 45 →](day-45.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
