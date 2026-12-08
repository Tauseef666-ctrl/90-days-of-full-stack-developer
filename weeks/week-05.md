---
week: 5
phase: "Frontend"
theme: "Browser APIs, async JavaScript & testing"
days: "29–35"
deliverable: "API-powered dashboard"
---

# Week 5 — Browser APIs, async JavaScript & testing

> **Goal:** Talk to real APIs, handle failure gracefully, and write your first meaningful tests.

**Days:** 29–35 · **Phase:** Frontend · **Deliverable:** API-powered dashboard

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Split code into ES modules and build it with Vite.
- Use promises, `async/await`, and the event loop correctly.
- Fetch data with proper loading, error, empty, and cancellation states.
- Choose between localStorage, sessionStorage, cookies, and IndexedDB.
- Write unit tests with Vitest and mock network requests.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [29](../days/day-29.md) | Modules, npm, and Vite | The quiz app split into ES modules and built with Vite. |
| [30](../days/day-30.md) | Async JavaScript: promises and the event loop | A set of async exercises and a loading UI that handles success and failure. |
| [31](../days/day-31.md) | Fetch, HTTP, and REST | A page that fetches real data and renders loading, error, and success states. |
| [32](../days/day-32.md) | APIs in practice: auth, pagination, and rate limits | A paginated search UI that handles API keys, errors, and rate limits correctly. |
| [33](../days/day-33.md) | Browser storage and caching | A written storage decision matrix and an implementation using the right store. |
| [34](../days/day-34.md) | Testing with Vitest | A unit test suite for pure logic with mocked network calls and a coverage report. |
| [35](../days/day-35.md) | Project day: API dashboard | A deployed dashboard with search, pagination, loading/error/empty states, and tests. |

## Weekly deliverable

**API-powered dashboard.** By the end of Day 35, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [javascript.info — Async](https://javascript.info/async)
- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Vite guide](https://vite.dev/guide/)
- [Vitest guide](https://vitest.dev/guide/)
- [Public APIs list](https://github.com/public-apis/public-apis)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. What is the difference between the microtask and macrotask queues?
2. Why does `fetch` resolve on a 404, and what should you check?
3. What is a CORS preflight, and when is it sent?
4. When is a unit test the wrong level of confidence?

## Checklist

- [ ] The dashboard handles loading, empty, error, and success.
- [ ] Search requests are debounced and stale requests are cancelled.
- [ ] The core data transformation has unit tests.
- [ ] No private API key is present in the client bundle.
- [ ] The dashboard is deployed and works on a phone.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 4](week-04.md) · [Curriculum](../CURRICULUM.md) · [Week 6 →](week-06.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
