# Six-Week Interview Study Plan

> A realistic plan that runs alongside Weeks 11–13 of the main curriculum. It covers all 135 prompts in this bank (115 technical + 20 behavioral), eight mock interviews, and four review loops.

The plan assumes **60–75 minutes on interview prep, 6 days a week**, on top of the repo's 2–3 hours. If that is too much during capstone week, read [If you fall behind](#if-you-fall-behind) before cutting anything.

---

## The rules

1. **Answer before you read.** Spend 60–90 seconds answering aloud, then compare with the written answer. Reading first creates recognition, not recall.
2. **One story, one example.** Tie every technical answer to TaskFlow, the capstone, or a real bug you fixed. Interviewers remember specifics.
3. **Keep an error log.** One line per miss: question, what you said, what was missing, next review date. This is the most valuable artifact you will produce.
4. **Review on a schedule.** Re-answer missed questions after 1 day, 3 days, 7 days, and 21 days. Do not just reread them.
5. **Mocks are non-negotiable.** Eight sessions, recorded if possible. A mock you avoid is the interview you fail.
6. **Stop at the time limit.** More volume is not better if you cannot explain what you covered. A finished review beats a rushed new topic.

### Daily template (60–75 minutes)

| Minutes | Activity |
|---:|---|
| 10 | Recall yesterday's misses from the error log, without notes |
| 35 | New prompts: answer aloud, then read, then log the gap |
| 15 | Code or write: one snippet, one SQL query, or one STAR outline |
| 10 | Update the error log and schedule the next review |

On mock days, replace the 35-minute block with the mock and use the remaining time for feedback.

### Scoring rubric

Score every answer 0–4 in the error log. Target **3 on Junior and Mid**, **2 on Stretch**.

| Score | Meaning |
|---:|---|
| 0 | No answer, or fundamentally wrong |
| 1 | Vague; recognizes the term but cannot explain it |
| 2 | Correct but shallow; no example or tradeoff |
| 3 | Precise, with an example and one tradeoff or edge case |
| 4 | Could teach it; handles follow-ups and counterexamples |

---

## Calendar mapping

The six-week plan starts on **Day 71, the first day of repo Week 11**. Weeks 1–3 overlap repo Weeks 11–13; Weeks 4–6 run after Day 90, while the capstone is fresh and you are applying.

| Plan week | Repo week | Repo theme | Interview focus |
|---|---|---|---|
| 1 | Week 11 (Days 71–77) | Testing, security, code quality | JavaScript fundamentals and functions |
| 2 | Week 12 (Days 78–84) | Docker, CI/CD, deployment | JavaScript objects, async, browser; React rendering/state |
| 3 | Week 13 (Days 85–90) | Capstone, portfolio, career | React hooks/performance/RSC; backend HTTP/Node |
| 4 | After Day 90 | Ship and apply | Backend auth/DB/scaling; SQL joins/aggregation/indexes |
| 5 | After Day 90 | Ship and apply | SQL transactions/schema; system design; behavioral |
| 6 | After Day 90 | Interview loop | Full review and full-loop mocks |

If you land an interview before Week 6, use the [compressed track](#compressed-track-interview-in-three-weeks) instead of abandoning the plan.

---

## Week 1 — JavaScript fundamentals

**New prompts:** 18 technical (JavaScript Q1–18) + 3 behavioral = **21**.
**Repo overlap:** Week 11 testing and security. Use your TaskFlow tests as examples when you explain closures, async, and error handling.

| Day | Work |
|---|---|
| 1 | JS Q1–6: `let`/`const`, primitives, equality, falsy values, TDZ, closures |
| 2 | JS Q7–9: event loop, `this`, prototypes. Write the ordering example from memory |
| 3 | JS Q10–13: function forms, hoisting, defaults, rest/spread |
| 4 | JS Q14–18: purity, higher-order functions, `call`/`apply`/`bind`, currying, ESM |
| 5 | Behavioral prompts 1–3. Write one-paragraph outlines, not scripts |
| 6 | Review all misses; re-answer three questions cold; **mock 1: 20-minute JS fundamentals** |
| 7 | Rest or light review of the error log |

**Deliverable:** a one-page JS cheat sheet in your own words and three behavioral story outlines.

---

## Week 2 — JavaScript depth and React rendering

**New prompts:** 17 technical (JavaScript Q19–35) + 14 React (Q1–14) + 3 behavioral = **34**.
**Repo overlap:** Week 12 Docker, CI/CD, and deployment. The interview work is deliberately lighter on repo overlap this week; protect the daily 60 minutes and bank the deployment details for the backend and behavioral answers later.

| Day | Work |
|---|---|
| 1 | JS Q19–23: copies, `freeze`, `map`/`forEach`/`reduce`, `sort`, searching |
| 2 | JS Q24–27: `Map`, destructuring, promises, combinators |
| 3 | JS Q28–31: async errors, sequential vs parallel, async return, cancellation |
| 4 | JS Q32–35: events, storage, `fetch`/CORS, debounce. Code debounce from scratch |
| 5 | React Q1–7: render/commit, JSX, keys, inputs, conditional rendering, purity, error boundaries |
| 6 | React Q8–14 + behavioral 4–6; **mock 2: 30-minute React + JS** |
| 7 | Review: re-answer every missed question; update the error log |

**Deliverable:** a working debounce utility with a test, and a list of every React hydration or state bug you have personally hit.

---

## Week 3 — React depth and backend HTTP

**New prompts:** 16 React (Q15–30) + 14 backend (Q1–14) + 3 behavioral = **33**.
**Repo overlap:** Week 13 capstone, portfolio, and career. The capstone uses React and Next.js, so the React depth work is immediately applicable; do not let interview prep displace capstone delivery. Cut Stretch questions before cutting capstone time.

| Day | Work |
|---|---|
| 1 | React Q15–18: hooks rules, refs, reducer, memoization and the compiler |
| 2 | React Q19–21: custom hooks, context/`use()`, transitions |
| 3 | React Q22–26: re-renders, `memo`, code splitting, virtualization, profiling |
| 4 | React Q27–30: Server Components, Server Actions, `use()`, React Compiler |
| 5 | Backend Q1–6: methods, status codes, REST, PUT/PATCH, CORS, caching |
| 6 | Backend Q7–14 + behavioral 7–9; **mock 3: 30-minute backend/API** |
| 7 | Review; write a one-page "request lifecycle" diagram for TaskFlow |

**Deliverable:** a diagram of one request from browser to Postgres and back, including auth, validation, and error handling.

---

## Week 4 — Backend security, data, and SQL

**New prompts:** 16 backend (Q15–30) + 12 SQL (Q1–12) + 4 behavioral = **32**.
**Repo overlap:** post-Day 90. The capstone is finished but still fresh; use its auth and schema decisions as your examples, and do not describe a system you did not build.

| Day | Work |
|---|---|
| 1 | Backend Q15–18: sessions/JWT, password hashing, injection/XSS, CSRF |
| 2 | Backend Q19–22: IDOR/authz, Better Auth, hardening, SQL vs NoSQL |
| 3 | Backend Q23–26: Prisma migrations, N+1, transactions, indexes/`EXPLAIN` |
| 4 | Backend Q27–30: stateless scaling, caching, queues, production readiness |
| 5 | SQL Q1–6: joins and aggregation. Write each query before reading the answer |
| 6 | SQL Q7–12 + behavioral 10–13; **mock 4: 30-minute SQL and schema** |
| 7 | Review; run `EXPLAIN` on one real TaskFlow query |

**Deliverable:** one real query plan before/after an index, with a sentence explaining the change.

---

## Week 5 — SQL depth, system design, behavioral

**New prompts:** 8 SQL (Q13–20) + 4 behavioral = **12**, plus the system design framework and all five walkthroughs.
**Repo overlap:** post-Day 90. The capstone is your best system design story; use it, but keep the scope honest.

| Day | Work |
|---|---|
| 1 | SQL Q13–15: ACID, isolation, deadlocks. Write a transaction and a retry note |
| 2 | SQL Q16–20: keys, normalization, foreign keys, timestamps, JSONB |
| 3 | System design framework and building blocks. Draw the diagram from memory |
| 4 | Walkthroughs 1–2 (URL shortener, task manager). 20 minutes each, aloud |
| 5 | Walkthroughs 3–5 (chat, news feed, rate limiter). Focus on the deep dive |
| 6 | Behavioral 14–17; **mock 5a: 45-minute system design**, then **mock 5b: 30-minute behavioral** |
| 7 | Review both mocks within 24 hours; rewrite the weakest story |

**Deliverable:** five one-page designs with requirements, API, schema, and one tradeoff each.

---

## Week 6 — Full loops and weak spots

**New prompts:** 3 behavioral (18–20). No new technical questions.
**Focus:** retrieval, full-loop mocks, and the stories you will actually tell.

| Day | Work |
|---|---|
| 1 | Behavioral 18–20; finalize six to eight core stories with metrics |
| 2 | Re-answer all score-0 and score-1 questions from the error log |
| 3 | **Mock 6: full loop A** — 20 minutes behavioral + 40 minutes technical/system design |
| 4 | Review mock A; fix the top three gaps; re-record one story |
| 5 | **Mock 7: full loop B** — different interviewer or format; include SQL and React |
| 6 | Review mock B; company-specific research; prepare interviewer questions |
| 7 | Light review only. Sleep. Do not learn a new framework the night before |

**Deliverable:** a final one-page scorecard, a polished story bank, and a list of questions for each company.

---

## Mock interview schedule

| Mock | Week | Format | Focus | Review |
|---|---:|---|---|---|
| 1 | 1 | 20 min | JS fundamentals, 6–8 questions | Same day |
| 2 | 2 | 30 min | React rendering/state + JS async | Within 24h |
| 3 | 3 | 30 min | Backend HTTP/Node/API design | Within 24h |
| 4 | 4 | 30 min | SQL joins, aggregation, schema | Within 24h |
| 5a | 5 | 45 min | System design: task manager or URL shortener | Within 24h |
| 5b | 5 | 30 min | Behavioral, 4 prompts | Within 24h |
| 6 | 6 | 60 min | Full loop A | Next day |
| 7 | 6 | 60 min | Full loop B | Next day |

Sessions 5a and 5b are counted separately, so the table contains **eight** mock interviews.

Use a peer, a mentor, a recorded self-mock, or an AI interviewer with the answers hidden. A self-mock is weaker than a real person because you unconsciously skip the follow-ups; do at least three with another human.

**Mock rules:** share the format in advance, no notes during the answer, one clarifying question allowed, and 5 minutes of feedback at the end. Record if the tool permits; watch for filler words, rambling, and apologies.

---

## Review loops

### Daily (10 minutes)

Re-answer yesterday's misses from the error log without looking. If you miss it twice, mark it for the weekly review.

### Weekly (45 minutes, day 7)

1. Re-answer every question scored 0–1.
2. Re-answer two random questions scored 3 to confirm retention.
3. Update the error log with new scores.
4. Pick one weak topic for the next week's warm-up.

### Spaced schedule

| Review | When | What |
|---|---|---|
| R1 | Same day | Re-explain the answer in one sentence |
| R2 | +1 day | Answer cold, no notes |
| R3 | +3 days | Answer plus one follow-up |
| R4 | +7 days | Answer plus a code or SQL example |
| R5 | +21 days | Teach it to someone else, or record it |

### Error log format

```text
Date | File/Q# | Score | What I missed | Next review | Fixed?
-----|---------|-------|---------------|-------------|-------
6/12 | js Q7   | 2     | Said timers before microtasks | 6/13 | 
6/12 | sql Q3  | 1     | NOT IN NULL trap | 6/13 |
```

Keep it in a single file or spreadsheet. At the end of Week 6, the unresolved rows are your final study list.

---

## Running in parallel with Weeks 11–13

**Week 11 (testing, security, quality).** Your TaskFlow tests are interview material. When you answer "how do you test async code?" or "how do you prevent regressions?", use the actual Vitest and Playwright tests you wrote. Do not let interview prep replace the week's deliverable; the hardened MVP is the evidence.

**Week 12 (Docker, CI/CD, deployment).** This is the best source of backend and operations stories: environment validation, migrations in a pipeline, a failed deploy, a rollback. Write one paragraph after each deploy while the details are fresh. It becomes both a behavioral story and a system design answer.

**Week 13 (capstone, portfolio, career).** Protect capstone time. Interview prep is capped at 60–75 minutes; if the capstone is at risk, cut new Stretch questions, not mocks or sleep. Use the capstone as your system design walkthrough, but be able to say what you deliberately did not build.

**After Day 90.** Weeks 4–6 assume you are applying. Keep the daily template, but replace some study blocks with applications and coffee chats. A mock interview is worth more than a fourth pass through the same notes.

---

## Compressed track: interview in three weeks

If an interview lands early, you cannot cover 135 prompts at the same depth. Prioritize:

| Week | Focus | Prompts |
|---|---|---|
| 1 | JS fundamentals/functions/async, React rendering/state/hooks | JS Q1–35, React Q1–21 |
| 2 | Backend core, SQL core, React performance/RSC | Backend Q1–30, SQL Q1–12, React Q22–30 |
| 3 | SQL transactions/schema, system design, behavioral, full mocks | SQL Q13–20, 5 walkthroughs, behavioral 1–20, 2 full mocks |

That is roughly 90 technical prompts plus 20 behavioral in 21 days, at 90–120 minutes per day. It is aggressive but feasible if you already built the projects. Skip Stretch questions first; never skip the mocks or the behavioral stories.

**48 hours before an interview:** review your six core stories, the company's product, and the three weakest error-log entries. Do not start a new topic.

**The day before:** one light mock or a spoken walkthrough, then stop. Prepare clothes, setup, and questions.

**The day of:** review only your story headlines and two or three key tradeoffs. Arrive early, test audio, and have water.

---

## If you fall behind

- **Protect mocks and behavioral stories.** They have the highest return per hour and cannot be crammed.
- **Cut Stretch questions, not Junior/Mid.** A shaky junior answer is worse than an unexplored edge case.
- **Reduce new questions before reducing review.** Coverage without retention is wasted time.
- **Do not restart the plan.** Shift the remaining weeks and keep the sequence; a plan you finish imperfectly beats a plan you abandon.
- **If a repo week is on fire,** do 20 minutes of recall and one mock that week, then resume. A missed week is recoverable; a missed interview is not.

---

## Final checklist

- [ ] All 35 JavaScript questions answered aloud at least once
- [ ] All 30 React questions answered aloud at least once
- [ ] All 30 backend questions answered aloud at least once
- [ ] All 20 SQL questions written by hand, not just read
- [ ] Six to eight behavioral stories with metrics and a reflection
- [ ] Five system design walkthroughs drawn from memory
- [ ] Eight mocks completed, each reviewed within 24 hours
- [ ] Error log has no unresolved score-0 or score-1 entries
- [ ] Three questions prepared for each interviewer
- [ ] One full loop completed under time pressure

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
