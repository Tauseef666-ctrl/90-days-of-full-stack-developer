---
week: 6
phase: "Frontend"
theme: "TypeScript & React foundations"
days: "36–42"
deliverable: "React task manager"
---

# Week 6 — TypeScript & React foundations

> **Goal:** Build typed React components and a task manager you understand line by line.

**Days:** 36–42 · **Phase:** Frontend · **Deliverable:** React task manager

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Model data with types, unions, generics, and utility types.
- Build typed components with props, state, and controlled forms.
- Use effects only for external systems, with correct cleanup.
- Extract reusable logic into custom hooks without over-abstracting.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [36](../days/day-36.md) | TypeScript fundamentals | Your JavaScript utilities converted to strict TypeScript with meaningful types. |
| [37](../days/day-37.md) | Generics, utility types, and type-safe APIs | A typed API layer with generics, utility types, and runtime validation at the boundary. |
| [38](../days/day-38.md) | React fundamentals: components and JSX | A React + TypeScript app with typed components, props, and lists. |
| [39](../days/day-39.md) | State, events, and controlled forms | An interactive React task list with add, toggle, delete, and filter. |
| [40](../days/day-40.md) | Effects, refs, and the Rules of React | A data-fetching component with correct cleanup and a written list of effects you removed. |
| [41](../days/day-41.md) | Composition, custom hooks, and context | A small hooks library and a themed layout built with composition instead of prop drilling. |
| [42](../days/day-42.md) | Project day: typed React task manager | A deployed React + TypeScript task manager with projects, filters, persistence, and keyboard support. |

## Weekly deliverable

**React task manager.** By the end of Day 42, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Total TypeScript: Essentials (free book)](https://www.totaltypescript.com/books/total-typescript-essentials)
- [React — Learn](https://react.dev/learn)
- [Codevolution — React 19 tutorial](https://www.youtube.com/playlist?list=PLC3y8-rFHvwg9D7EOSEBabuutIdKZN5V3)
- [React — Rules of React](https://react.dev/reference/rules)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. When would you use a `type` instead of an `interface`?
2. What is the difference between controlled and uncontrolled inputs?
3. When should you not use `useEffect`?
4. What makes a custom hook reusable rather than just a renamed function?

## Checklist

- [ ] Strict TypeScript is enabled with no unexplained `any`.
- [ ] The task manager supports add, edit, complete, delete, and filter.
- [ ] State is persisted safely and survives a reload.
- [ ] The app is keyboard accessible and deployed.
- [ ] The README explains the state model and one trade-off.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 5](week-05.md) · [Curriculum](../CURRICULUM.md) · [Week 7 →](week-07.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
