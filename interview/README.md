# Interview Preparation

> A question bank and a six-week plan for junior full-stack interviews, aligned with the stack in this repository: TypeScript 7, React 19.3, Next.js 16.5, Node 26, Express 5, PostgreSQL 18, Prisma 7, Better Auth 1.7, Zod 4, Vitest 5, and Playwright 1.65.

This is not a list of leaked questions. Every technical prompt has a concise answer, every behavioral prompt has guidance, and the system design section gives you a repeatable structure rather than a pile of architecture diagrams. The goal is to help you explain your reasoning under pressure.

---

## What is inside

| File | Contents | Prompts | Use it for |
|---|---|---:|---|
| [javascript.md](javascript.md) | Fundamentals, functions and scope, objects and arrays, async, browser | 35 | First technical round; coding-adjacent questions |
| [react.md](react.md) | Rendering and JSX, state and effects, hooks, performance, React 19/Server Components | 30 | Frontend and full-stack rounds |
| [backend.md](backend.md) | HTTP/REST, Node/Express, auth/security, databases/ORMs, scaling/operations | 30 | Backend and full-stack rounds |
| [sql.md](sql.md) | Joins, aggregation, indexes, transactions, schema design — with SQL examples | 20 | SQL screens, take-homes, data modeling |
| [behavioral.md](behavioral.md) | STAR structure, 20 prompts, three full example outlines, questions to ask interviewers | 20 | Every loop; the round candidates underprepare |
| [system-design.md](system-design.md) | Framework, building blocks, five compact walkthroughs, junior expectations | 5 walkthroughs | Junior system design and architecture discussions |
| [study-plan.md](study-plan.md) | Six-week schedule, weekly counts, eight mocks, review loops | — | Planning and execution |

**Totals:** 115 technical questions + 20 behavioral prompts = **135 prompts**, plus five system design walkthroughs.

The technical questions are tagged **Junior**, **Mid**, or **Stretch**. Junior and Mid are the core of a junior interview; Stretch questions are differentiators. Do not skip the Junior questions because they look easy — most rejections come from a shaky explanation of something basic, not from an unknown advanced topic.

---

## How to use the bank

### 1. Answer before you read

Read the question, close the file, and answer aloud for 60–90 seconds. Then compare. This is uncomfortable and much more effective than reading answers and feeling recognition.

### 2. Give one concrete example

For each answer, attach a specific example from TaskFlow, your capstone, a course project, or a bug you fixed. "I used `Promise.all` in the dashboard loader to fetch tasks and projects in parallel, which cut the page's data wait from about 600 ms to 350 ms" is stronger than a definition.

### 3. Log the gap, not the topic

Write down what was missing: "forgot that `fetch` does not reject on 404", not "review async". A precise gap is fixable; a broad topic is not.

### 4. Review on a schedule

Re-answer misses after 1, 3, 7, and 21 days. Use the [study plan](study-plan.md) for the daily and weekly loops. Rereading is not review; retrieval is.

### 5. Code the small things

Type debounce, a Zod schema, a SQL join, a transaction, and the rate-limiter Lua script. If an answer includes code, be able to write a minimal version without autocomplete.

### 6. Do the mocks

Eight sessions are scheduled in the plan. At least three should be with another person. Record them if you can; you will hear the rambling you cannot hear in your head.

### 7. Stop studying the night before

The last 24 hours are for sleep, setup, and reviewing your story headlines. New topics at that point add anxiety, not knowledge.

---

## Six-week cadence

The full schedule, daily breakdown, and compressed track are in [study-plan.md](study-plan.md). The summary:

| Week | Focus | New prompts | Mock | Runs alongside |
|---|---|---:|---|---|
| 1 | JavaScript fundamentals and functions; start behavioral stories | 18 + 3 = 21 | 20-min JS | Repo Week 11 (testing, security) |
| 2 | JavaScript objects/async/browser; React rendering and state | 17 + 14 + 3 = 34 | 30-min React + JS | Repo Week 12 (Docker, CI/CD) |
| 3 | React hooks/performance/RSC; backend HTTP and Node | 16 + 14 + 3 = 33 | 30-min backend | Repo Week 13 (capstone, career) |
| 4 | Backend auth/DB/scaling; SQL joins/aggregation/indexes | 16 + 12 + 4 = 32 | 30-min SQL | After Day 90 |
| 5 | SQL transactions/schema; system design; behavioral | 8 + 4 = 12 | 45-min design + 30-min behavioral | After Day 90 |
| 6 | Full review, story polish, full-loop mocks | 3 behavioral | Two 60-min full loops | After Day 90 |

**Weekly rhythm:** 6 days of 60–75 minutes, 1 day of review or rest. The plan starts on **Day 71**, the first day of repo Week 11, and continues three weeks past Day 90. If an interview lands sooner, use the compressed three-week track in the study plan.

**If you only have 30 minutes a day:** do 10 minutes of recall, 15 minutes of new questions, and 5 minutes of logging. Cut Stretch questions first. Never cut the mocks.

---

## Where the answers come from

The technical answers prioritize the mental model and the tradeoff over version-specific trivia. Where the stack matters, the answer names it:

- **React 19.3:** Actions, `useActionState`, `use()`, `useOptimistic`, `useEffectEvent`, ref as a prop, Server Components, and React Compiler.
- **Next.js 16.5:** App Router, Server Components by default, Server Actions, `proxy.ts` for optimistic redirects (authorization belongs at the data layer), explicit caching and revalidation.
- **Node 26 / Express 5:** async errors forwarded to middleware, one-thread event loop, graceful shutdown, stateless scaling.
- **PostgreSQL 18 / Prisma 7:** `timestamptz`, `uuidv7()`, migrations, transactions, N+1, indexes and `EXPLAIN`, engine-free Prisma client with a driver adapter.
- **Better Auth 1.7 / Zod 4:** session cookies and server-side `getSession`, validation at trust boundaries, top-level formats such as `z.email()` and `z.iso.datetime()`.

Versions move. If an interviewer is on an older major, answer the concept and say what changed. The [tools page](../resources/tools.md) explains how to verify current versions before an interview.

---

## What this bank is not

- **Not a script.** The answers are short by design. You still need to expand them with your own examples.
- **Not a substitute for building.** The strongest interview preparation is a project you can explain end to end, including the bug that cost you a day.
- **Not a guarantee of questions.** Companies vary. Use the topics to find gaps, not to predict a specific interview.
- **Not exhaustive on advanced topics.** There is no Kafka internals, Kubernetes, or multi-region consensus here, because a junior interview rarely needs them and a shallow answer is worse than an honest "I have not worked with that."

---

## A note on honesty

If you do not know something, say so and describe how you would find out. Interviewers can tell the difference between a considered "I have not used that in production; I would start by reading the docs and building a small spike" and a confident bluff. The first answer builds trust; the second ends the loop.

The same applies to your stories. Do not invent a production incident or a metric. A course project with a real bug, a measured improvement, and a clear lesson is enough for a junior role.

---

## Start here

1. Read [study-plan.md](study-plan.md) and put the six weeks in your calendar.
2. Take the Week 1 self-check: answer five random [JavaScript](javascript.md) questions aloud and score them with the rubric.
3. Write your first three behavioral outlines from [behavioral.md](behavioral.md).
4. Book your first mock before Week 1 ends. A date on the calendar changes how you study.

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
