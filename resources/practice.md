# 🏋️ Practice

> **Reading about coding is not practice.** Practice is struggling with a specific constraint, getting feedback, and doing it again better. This page gives you the reps.

## The weekly practice mix

| Day type | Practice | Time |
|---|---|---|
| Learning days | Build the day's exercise from memory | 60–90 min |
| Project day | Ship the weekly deliverable | 3–4 h |
| 2× per week | One focused drill (CSS, JS kata, SQL, algorithms) | 30–45 min |
| Weekly review | Re-do one thing you got wrong earlier | 30 min |
| From Week 11 | 2–3 interview problems per week | 45 min each |

**Do not practice everything every day.** Pick one drill, do it deliberately, and spend the rest of the time building.

---

## 1. Frontend practice

| Platform | Best for | Use it in |
|---|---|---|
| [Frontend Mentor](https://www.frontendmentor.io/) | Building real UIs from professional designs | Weeks 2–3, 7, 13 |
| [CSS Battle](https://cssbattle.dev/) | CSS fluency, positioning, gradients | Weeks 2–3 |
| [Flexbox Froggy](https://flexboxfroggy.com/) | Flexbox mental model | Day 12 |
| [Grid Garden](https://cssgridgarden.com/) | CSS Grid mental model | Day 13 |
| [CodePen Challenges](https://codepen.io/challenges) | Creative prompts and community feedback | Weeks 2–7 |
| [JavaScript30](https://javascript30.com/) | 30 vanilla JS projects | Weeks 4–5 |
| [Exercism — JavaScript](https://exercism.org/tracks/javascript) | Language fluency with mentor feedback | Weeks 4–6 |
| [Codewars](https://www.codewars.com/) | Short daily katas (8–7 kyu) | Weeks 4–7 |
| [A11y Project checklist](https://www.a11yproject.com/checklist/) | Accessibility review | Weeks 3, 7, 11 |

### Frontend Mentor progression

1. **Newbie:** profile card, QR code component, social links profile.
2. **Junior:** pricing component, newsletter sign-up, contact form.
3. **Intermediate:** dashboard, multi-step form, REST API country app.
4. **Advanced:** full landing page, e-commerce product page, SaaS dashboard.

For each challenge:
- Read the brief and inspect the design file.
- Build mobile-first.
- Test keyboard navigation and a screen reader.
- Deploy it.
- Write a README with decisions and trade-offs.
- After submitting, read two other solutions and note one thing you would change.

---

## 2. JavaScript and TypeScript practice

| Platform | Best for | Use it in |
|---|---|---|
| [Exercism](https://exercism.org/tracks/javascript) | Fundamentals, feedback, test-driven exercises | Weeks 4–6 |
| [Codewars](https://www.codewars.com/) | Short, varied katas | Weeks 4–7 |
| [Type Challenges](https://github.com/type-challenges/type-challenges) | TypeScript type-level puzzles | Weeks 6–7 |
| [Total TypeScript — free tutorials](https://www.totaltypescript.com/tutorials) | Editor-first TypeScript exercises | Week 6 |
| [ES6 Katas](http://es6katas.org/) | Modern syntax reps | Week 4 |
| [You Don't Know JS exercises](https://github.com/getify/You-Dont-Know-JS) | Deep language understanding | Weeks 4–6 |

**How to do a kata properly:**

1. Set a 25-minute timer.
2. Write the solution without looking anything up.
3. If stuck, write down the exact question you need answered.
4. Look up only that question.
5. After it passes, read one other solution and rewrite yours more clearly.
6. Add the problem to a "revisit in 7 days" list.

---

## 3. SQL and database practice

| Platform | Best for | Use it in |
|---|---|---|
| [SQLBolt](https://sqlbolt.com/) | Interactive SQL from zero | Days 57–58 |
| [PostgreSQL Exercises](https://pgexercises.com/) | Real Postgres query practice | Days 58–60 |
| [HackerRank SQL](https://www.hackerrank.com/domains/sql) | Interview-style SQL | Week 9 |
| [DataLemur SQL](https://datalemur.com/sql-tutorial) | Analytics-style questions | Week 9 |
| [Use The Index, Luke](https://use-the-index-luke.com/) | Indexing and query performance | Day 60 |
| [Postgres Explain Visualizer](https://explain.dalibo.com/) | Read `EXPLAIN ANALYZE` plans | Day 60 |

**The SQL drill:** create a schema with users, posts, comments, and likes. Write these without help:

- Count posts per user, including users with zero posts.
- Find the top 3 most-liked posts in the last 30 days.
- List users who commented on their own post.
- Add an index and prove it changes the plan.
- Write a transaction that transfers ownership safely.

---

## 4. Backend and API practice

| Exercise | What it teaches |
|---|---|
| Build a CRUD API for books, authors, and reviews | REST, validation, relationships |
| Add pagination, filtering, and sorting | Query design and API contracts |
| Add auth with sessions and roles | Security and authorization |
| Add rate limiting and request logging | Production concerns |
| Write integration tests with Supertest | Confidence without a browser |
| Break your own API with bad input | Error handling and validation |
| Add a Redis cache and measure it | Caching trade-offs |
| Deploy it and hit it with `curl` | Real-world debugging |

Use [Bruno](https://www.usebruno.com/) or [Hoppscotch](https://hoppscotch.io/) to build a request collection you commit to the repo. A documented API collection is a portfolio asset.

---

## 5. Testing practice

| Exercise | Tool |
|---|---|
| Unit-test a price calculator and a date formatter | Vitest |
| Test a form's validation and error messages | Testing Library |
| Test an API endpoint with a real test database | Vitest + Supertest |
| Test the "create task → see it in the list" journey | Playwright |
| Test keyboard-only navigation | Playwright |
| Mock a failed network request and assert the error state | MSW |
| Add a coverage threshold and fail CI below it | Vitest + GitHub Actions |

**Rule:** test behavior, not implementation. If you rename an internal variable, tests should not break. If you change what the user sees, they should.

---

## 6. Security practice (legal and safe)

| Exercise | Platform |
|---|---|
| SQL injection, XSS, CSRF, access control labs | [PortSwigger Web Security Academy](https://portswigger.net/web-security) |
| Full vulnerable app, open-ended challenges | [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) |
| Guided secure-coding lessons | [OWASP WebGoat](https://owasp.org/www-project-webgoat/) |
| Short security lessons | [Snyk Learn](https://learn.snyk.io/) |
| Secure coding course | [OpenSSF LFD121](https://openssf.org/training/courses/) |

**Never test a site you do not own or have written permission to test.** The labs exist so you can learn without breaking the law.

---

## 7. Interview practice

| Exercise | Platform |
|---|---|
| NeetCode 150 roadmap | [neetcode.io/roadmap](https://neetcode.io/roadmap) |
| Blind 75 | [NeetCode Blind 75](https://neetcode.io/practice) |
| SQL interview questions | [DataLemur](https://datalemur.com/) |
| System design fundamentals | [System Design Primer](https://github.com/donnemartin/system-design-primer) |
| Behavioral stories | [Tech Interview Handbook](https://www.techinterviewhandbook.org/) |
| Mock interviews | Peers, Discord communities, or [Pramp](https://www.pramp.com/) |

**Cadence from Week 11:**

- Monday: 1 easy/medium algorithm problem (25 min).
- Wednesday: 1 medium problem (35 min) + review.
- Friday: 1 system design outline (20 min) or 1 behavioral story (15 min).
- Sunday: redo one problem you failed.

Quality beats volume. A problem you can explain fully is worth five you half-solved.

---

## 8. Project ladder (if you want more reps)

Build these in order when you finish a weekly deliverable early:

| # | Project | Skills |
|---:|---|---|
| 1 | Personal profile page | Semantic HTML, CSS, responsive |
| 2 | Pricing page clone | Flexbox/Grid, design fidelity |
| 3 | Quiz app | DOM, state, timers, accessibility |
| 4 | Weather dashboard | Fetch, async, loading/error states |
| 5 | Markdown notes app | LocalStorage, CRUD, forms |
| 6 | Movie explorer | React, routing, API, search |
| 7 | Expense tracker | TypeScript, charts, persistence |
| 8 | REST API + Postgres | Express, validation, SQL, auth |
| 9 | Full-stack task manager | Next.js, Prisma, Better Auth, tests |
| 10 | Capstone SaaS | Everything, deployed with CI/CD |

Each project should have: a README, a live URL, tests where sensible, and one thing you would do differently next time.

---

## 9. Deliberate practice checklist

Before each drill:

- [ ] I know exactly what skill I am practicing.
- [ ] I have a time limit.
- [ ] I will not look at the solution until I have tried for at least 15 minutes.
- [ ] I will write down the exact point where I got stuck.
- [ ] I will compare my solution to one better solution afterward.
- [ ] I will schedule a revisit in 7 days.

After each drill:

- [ ] What did I get wrong, specifically?
- [ ] What is the underlying concept I missed?
- [ ] What will I do differently next time?
- [ ] Where did I write this down?

---

## 10. Code review checklist (review your own PRs)

- [ ] Names describe intent; no `data`, `temp`, `foo`.
- [ ] Functions do one thing and are easy to test.
- [ ] No duplicated logic that should be shared.
- [ ] Errors are handled, not swallowed.
- [ ] Inputs are validated at the boundary.
- [ ] Loading, empty, error, and success states exist.
- [ ] Keyboard navigation and focus states work.
- [ ] Mobile layout works at 320 px and 1440 px.
- [ ] No secrets, API keys, or `.env` files committed.
- [ ] Tests cover the behavior, not the implementation.
- [ ] The README explains how to run it.
- [ ] The diff is small enough to review in one sitting.

---

**Back to:** [Resources](README.md) · [Courses](courses.md) · [YouTube](youtube.md) · [LEARN](../LEARN.md)
