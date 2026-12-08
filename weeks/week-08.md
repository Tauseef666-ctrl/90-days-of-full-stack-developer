---
week: 8
phase: "Backend"
theme: "Node.js, Express & API design"
days: "50–56"
deliverable: "Production-style REST API"
---

# Week 8 — Node.js, Express & API design

> **Goal:** Build an API with correct HTTP semantics, validation, authentication, and tests.

**Days:** 50–56 · **Phase:** Backend · **Deliverable:** Production-style REST API

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Use the Node runtime, modules, the file system, and environment variables.
- Build Express 5 routes with correct status codes and middleware order.
- Design a consistent REST contract with pagination and error shapes.
- Implement secure sessions, password hashing, and ownership checks.
- Harden uploads, email, rate limits, CORS, and headers.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [50](../days/day-50.md) | The Node.js runtime | A small CLI that reads and writes JSON, accepts arguments, and exits with useful codes. |
| [51](../days/day-51.md) | HTTP and Express 5 fundamentals | A working Express API with routes, params, query strings, JSON bodies, and status codes. |
| [52](../days/day-52.md) | REST API design | A written API contract with resources, pagination, filtering, errors, and versioning. |
| [53](../days/day-53.md) | Middleware, validation, and error handling | An API where every input is validated and every error has the same shape. |
| [54](../days/day-54.md) | Authentication and authorization | A secure register/login/logout flow with hashed passwords, sessions, and ownership checks. |
| [55](../days/day-55.md) | Uploads, email, rate limits, and hardening | An API with safe file uploads, transactional email, rate limiting, and security headers. |
| [56](../days/day-56.md) | Project day: production-style REST API | A deployed Express API with auth, CRUD, validation, tests, and documentation. |

## Weekly deliverable

**Production-style REST API.** By the end of Day 56, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [Node.js Learn](https://nodejs.org/en/learn)
- [Express docs](https://expressjs.com/)
- [REST API tutorial](https://restfulapi.net/)
- [Better Auth docs](https://www.better-auth.com/docs)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. What is middleware, and why does order matter?
2. What is the difference between 401 and 403?
3. When would you choose sessions over JWTs?
4. What is an IDOR, and how do you prevent it?

## Checklist

- [ ] Every route validates its input on the server.
- [ ] Every read and write checks ownership, not just authentication.
- [ ] Errors share one shape and include a request ID.
- [ ] Integration tests cover auth, validation, and forbidden access.
- [ ] The API is deployed with a request collection and a README.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 7](week-07.md) · [Curriculum](../CURRICULUM.md) · [Week 9 →](week-09.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
