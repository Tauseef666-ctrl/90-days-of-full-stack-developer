# Project 3 — Capstone

> **Six days. One small product. Shipped.** The capstone is where you prove you can scope, build, test, and deploy without a tutorial holding your hand.

## The brief

Build a small, real product that solves a problem you actually have, or one you can clearly describe. It must have users, authentication, persistent data, a deployed URL, tests, and a README that explains your decisions.

**It does not need to be original.** It needs to be **yours**, **finished**, and **explainable**.

## Scope rules

A capstone that ships beats a capstone that impresses.

| Constraint | Rule |
|---|---|
| Core features | **3–5**, no more |
| User roles | One, or two at most |
| External integrations | **One**, maximum |
| Build time | Days 85–88 (four working days) |
| Polish + docs | Day 89 |
| Demo + interview | Day 90 |
| Team | Solo |

If a feature does not serve the core job, cut it. Write the cut list down; it becomes your "what I would do next" section.

## Requirements

### Product

- [ ] A clear problem statement and target user.
- [ ] 3–5 core features that work end to end.
- [ ] Authentication (Better Auth or equivalent) with protected data.
- [ ] Persistent data in PostgreSQL via Prisma or Drizzle.
- [ ] Server-side authorization on every read and write.
- [ ] Empty, loading, error, and success states.
- [ ] Responsive down to 375 px and usable with a keyboard.
- [ ] Seed data so a reviewer can explore immediately.

### Engineering

- [ ] TypeScript strict mode; no unexplained `any`.
- [ ] Input validation at every boundary (Zod).
- [ ] Unit tests for core logic.
- [ ] At least one integration test for the most important API path.
- [ ] At least one Playwright E2E journey.
- [ ] No secrets in the repo; `.env.example` is complete.
- [ ] Error tracking (Sentry or equivalent) or structured logs.
- [ ] A health check endpoint.

### Delivery

- [ ] Deployed to a public URL with HTTPS.
- [ ] CI runs lint, typecheck, tests, and build on every push.
- [ ] A README following the project template, with screenshots.
- [ ] A 3-minute demo video (Loom, OBS, or a screen recording).
- [ ] A short "case study" post or LinkedIn write-up (optional but recommended).

---

## Day-by-day plan

### Day 85 — Scope and design

**Morning (90 min):**

- Write the problem statement in one paragraph.
- Define the target user and the one job they need done.
- List features, then cut to 3–5.
- Write the "not doing" list.

**Afternoon (90 min):**

- Sketch the data model (tables, fields, relationships).
- Sketch 3–5 screens on paper or Excalidraw.
- Choose the stack (reuse TaskFlow's stack unless you have a strong reason).
- Create the repo, README skeleton, `.env.example`, and deploy a "hello world" to production **today**.

**Deliverable:** a one-page spec, an ERD, wireframes, and a live hello-world URL.

### Day 86 — Sprint 1: the spine

- Set up the database, schema, and migrations.
- Implement auth and the protected shell (layout, nav, session).
- Build the primary create/read flow for the core resource.
- Deploy after the first working flow. Do not wait until the end.

**Deliverable:** a deployed app where a user can sign up and create the core thing.

### Day 87 — Sprint 2: the differentiator

- Build the feature that makes the product worth using (the second and third core features).
- Add validation, error states, and empty states.
- Write unit tests for the core logic.
- Commit small and often.

**Deliverable:** the core job works end to end for a real user.

### Day 88 — Sprint 3: quality

- Add the E2E journey and one integration test.
- Fix accessibility issues: labels, focus, keyboard, contrast.
- Add loading skeletons and optimistic updates where they matter.
- Seed realistic data.
- Run a security pass: authorization, input validation, headers, secrets.
- Deploy and test on a phone.

**Deliverable:** a feature-complete, tested, accessible app.

### Day 89 — Polish, docs, portfolio

- Write the README: problem, demo, stack, architecture, decisions, trade-offs, setup.
- Record the 3-minute demo.
- Update your portfolio with the capstone.
- Update your resume with one outcome-oriented bullet.
- Add the project to your GitHub pinned repos.

**Deliverable:** a portfolio-ready project page and a demo video.

### Day 90 — Demo and next steps

- Do a mock interview: 3 minutes demo + 10 minutes of questions.
- Answer: why this stack, what was hard, what would you change, how does auth work, how is data protected.
- Write the next 90-day plan (see `ROADMAP.md`).
- Celebrate. You shipped.

**Deliverable:** a recorded mock interview and a written next-90-days plan.

---

## Capstone ideas (pick one, keep it small)

| Idea | Core features | Why it works |
|---|---|---|
| **Habit tracker** | Create habits, daily check-ins, streaks, weekly summary | Small data model, clear value, easy to demo |
| **Recipe box** | Save recipes, search by ingredient, meal plan, shopping list | Relational data, good filtering practice |
| **Invoice generator** | Clients, line items, PDF export, paid/unpaid status | Real business value, teaches PDFs and money |
| **Booking tool** | Services, availability, bookings, confirmation email | Time zones and conflicts are a real challenge |
| **Link shortener** | Create links, custom slugs, click analytics, expiry | Tiny scope, teaches redirects and aggregation |
| **Reading list** | Save books, status, ratings, notes, tags | Simple CRUD with a pleasant UI |
| **Expense splitter** | Groups, expenses, balances, settle-up | Teaches money math and transactions |
| **Job application tracker** | Applications, stages, reminders, stats | You will actually use it |
| **Local event board** | Post events, browse by date, RSVP | Public + authenticated flows |
| **Flashcard app** | Decks, cards, spaced repetition, progress | Teaches scheduling and state |

**Avoid for a 6-day capstone:** real-time chat, video, a social network, a full e-commerce store, a multi-tenant team product, or anything requiring a mobile app. Those are excellent *next* projects, not this one.

---

## The capstone defense

You will be asked these in interviews. Prepare answers before Day 90.

1. **What problem does it solve, and for whom?**
2. **Walk me through the architecture.** Client, server, database, external services.
3. **How does authentication work?** Where is the session stored? How is it validated?
4. **How do you prevent one user from reading another user's data?**
5. **What is the most interesting bug you hit?** What was the cause?
6. **What would you do differently if you started again?**
7. **What is the next feature, and why that one?**
8. **How would this break at 10,000 users?** What would you change first?

If you cannot answer #3–#5 without looking, you are not done.

## Grading

Use the [project rubric](rubric.md). A capstone scoring below 75 is not ready to show. Fix the gaps or cut scope until the remaining features are excellent.

---

**Back to:** [Projects](README.md) · [Rubric](rubric.md) · [Week 13](../weeks/week-13.md) · [Interview prep](../interview/)
