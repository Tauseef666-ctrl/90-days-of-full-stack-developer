---
week: 7
phase: "Frontend"
theme: "React ecosystem & production patterns"
days: "43–49"
deliverable: "Movie/recipe explorer"
---

# Week 7 — React ecosystem & production patterns

> **Goal:** Add routing, server state, forms, accessible UI, and tests to a realistic frontend.

**Days:** 43–49 · **Phase:** Frontend · **Deliverable:** Movie/recipe explorer

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Build nested routes with URL-driven state and protected routes.
- Manage server state with TanStack Query, mutations, and optimistic updates.
- Choose between local state, context, and a small global store.
- Validate forms with Zod and React Hook Form.
- Test components by role with Testing Library and MSW.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [43](../days/day-43.md) | Routing with React Router | A multi-page app shell with nested routes, params, a 404, and URL-driven state. |
| [44](../days/day-44.md) | Server state with TanStack Query | A CRUD UI with cached queries, mutations, invalidation, and optimistic updates. |
| [45](../days/day-45.md) | Choosing a state management approach | A written state architecture decision and one refactor using the right tool. |
| [46](../days/day-46.md) | Forms and validation with React Hook Form + Zod | A typed, accessible form with schema validation and server-error handling. |
| [47](../days/day-47.md) | Styling and accessible components with shadcn/ui | A polished dashboard shell with theme tokens, accessible primitives, and dark mode. |
| [48](../days/day-48.md) | Testing React with Testing Library and MSW | A component test suite that queries by role and mocks the network at the boundary. |
| [49](../days/day-49.md) | Project day: routed explorer app | A deployed movie or recipe explorer with search, detail routes, favorites, and tests. |

## Weekly deliverable

**Movie/recipe explorer.** By the end of Day 49, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [React Router docs](https://reactrouter.com/start/)
- [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview)
- [React Hook Form](https://react-hook-form.com/get-started)
- [shadcn/ui docs](https://ui.shadcn.com/docs)
- [Testing Library docs](https://testing-library.com/docs/)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. Why should filters and search live in the URL?
2. What is the difference between `staleTime` and cache time?
3. When is context the wrong tool for shared state?
4. Why is `getByRole` preferred over querying by class name?

## Checklist

- [ ] Refreshing a detail route in production works.
- [ ] Every data view has loading, empty, and error states.
- [ ] At least three component tests cover real user behavior.
- [ ] Dialogs and menus work with the keyboard.
- [ ] The explorer is deployed with a clean README.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 6](week-06.md) · [Curriculum](../CURRICULUM.md) · [Week 8 →](week-08.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
