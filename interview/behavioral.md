# Behavioral Interview Prompts

> 20 STAR prompts, a structure for answers, three full example outlines, and questions to ask interviewers. Behavioral interviews are not a formality: they test judgment, ownership, and whether the team can safely give you real work.

---

## How to structure an answer

Use **STAR**, plus a short reflection at the end:

| Part | Share of answer | What to include |
|---|---:|---|
| **Situation** | 15–20% | Where, when, what was at stake. One or two sentences. |
| **Task** | 10–15% | Your specific responsibility. What were *you* asked to do? |
| **Action** | 50–60% | What you did, in first person, in order. Include the tradeoff and why. |
| **Result** | 10–20% | The measurable or concrete outcome. What changed? |
| **Learning** | 1–2 sentences | What you would do differently or now do by default. |

Aim for **90–120 seconds** for the main answer. Let the interviewer probe for detail. If you speak for four minutes, you are probably telling the history of the project rather than answering the question.

**Preparation system**

1. Build **six to eight core stories** that can flex across prompts: a conflict, a failure, a shipped result, an ambiguous problem, a leadership moment, a difficult deadline, a learning sprint, and a piece of technical impact.
2. Write each as **bullet points, not a script**. Scripts break under follow-up questions.
3. For every story, write down the **metric** or concrete outcome. If you do not have a number, use a verifiable fact: "the bug stopped reproducing", "the reviewer approved it in one pass", "the runbook cut the recovery steps from nine to three."
4. Practice **out loud** and record one minute of it. Cut filler, blame, and unnecessary backstory.
5. Be honest about scale. Coursework, open source, freelance work, and team projects are valid. Do not invent a production incident you did not handle.

**The "I" rule.** Interviewers know you worked on a team. Say "we" for context, but be explicit about your contribution: "I proposed the schema, built the migration, and wrote the integration test. My teammate built the UI." Taking all the credit is as damaging as taking none.

**Junior-level stories are fine.** You do not need a story about saving a company $2M. A bug you caught before launch, a test that prevented a regression, or a schema decision you explained well is enough. What matters is that *you* made a decision and can explain the reasoning.

---

## The 20 prompts

### Collaboration and conflict

**1. Tell me about a time you disagreed with a teammate.**
*Tests: conflict style, evidence-based reasoning, relationship repair.*
Prepare a disagreement about a technical decision, not a personality. Show that you listened, proposed a way to test both options, and committed to the team's decision even if it was not yours. Avoid stories where you were obviously right and the other person was unreasonable.

**2. Tell me about a time you received difficult feedback.**
*Tests: coachability, self-awareness.*
Name the feedback specifically, avoid defensiveness, and describe the behavior you changed. "My reviewer said my PRs were too large to review properly, so I split changes by concern and started opening draft PRs early." Follow up with what happened next.

**3. Describe a time you worked with someone whose style was very different from yours.**
*Tests: collaboration, adaptability.*
Contrast the styles without pathologizing the other person. Explain the adjustment you made — written summaries for a detail-oriented teammate, shorter check-ins for someone who preferred autonomy — and the result.

**4. Tell me about a time you persuaded someone to adopt your idea.**
*Tests: influence without authority, communication.*
Show that you understood their concern, brought evidence, and made the idea easy to accept. A small prototype, a benchmark, or a one-page proposal is stronger than "I explained it until they agreed."

### Ownership and failure

**5. Tell me about a mistake you made that affected other people.**
*Tests: accountability, repair.*
Choose a real mistake with a real consequence, state it plainly, and spend most of the answer on containment and prevention. Do not choose a humblebrag ("I cared too much") or a mistake that was actually someone else's fault.

**6. Describe a project that failed or missed its goal.**
*Tests: honesty, resilience, learning.*
Failure stories are risky, so pick one where the failure is clear but not catastrophic. Explain what you would do differently in scope, estimation, or validation. A failed project that produced a useful lesson and a smaller follow-up is a good story.

**7. Tell me about a time you shipped something with a bug.**
*Tests: quality ownership, process improvement.*
Cover detection, user impact, the fix, and the test or process change that prevents recurrence. "I added a Playwright test for the double-submit path and a unique constraint as a second line of defense" is stronger than "I was more careful."

**8. Tell me about a time you pushed back on scope or said no.**
*Tests: prioritization, professional boundaries.*
Show that you protected a quality bar or a deadline with a concrete tradeoff, not that you refused work. Offer the smaller version you could ship safely and let the stakeholder decide.

### Ambiguity and problem solving

**9. Tell me about a time you had to make progress without clear requirements.**
*Tests: ambiguity tolerance, structuring.*
Explain how you turned ambiguity into assumptions, a prototype, or a list of questions. Show that you validated with a user or stakeholder before building the whole thing.

**10. What is the hardest technical problem you have solved?**
*Tests: depth, debugging method.*
Pick something you can explain end to end. Describe the symptom, how you narrowed it down, the hypothesis you rejected, and the fix. Avoid name-dropping technology you cannot defend under follow-up.

**11. Tell me about a time you had to learn something quickly.**
*Tests: learning strategy, execution under time pressure.*
Name the constraint, the learning plan, and the first useful thing you built. "I read the docs, built a tiny spike, then threw the spike away and wrote the real version" is a credible pattern.

**12. Tell me about a time you found a problem nobody asked you to fix.**
*Tests: initiative, judgment.*
Show that you noticed something, quantified the cost, and fixed it without derailing your committed work. Good examples: flaky tests, a broken onboarding step, a slow query, a missing index.

### Prioritization and execution

**13. Tell me about a time you had too much to do and had to prioritize.**
*Tests: judgment, communication.*
List the competing work, the criteria you used (impact, deadline, dependency, risk), what you deferred, and who you told. Prioritization without communication is just silently dropping work.

**14. Describe a time you missed a deadline.**
*Tests: ownership, early communication.*
Explain the warning signs, when you raised them, the options you offered, and what changed in your estimation process. Do not pretend you have never missed one; interviewers rarely believe it.

**15. Tell me about a time you improved a process or developer experience.**
*Tests: systems thinking, impact.*
Examples: CI time, flaky tests, local setup, review turnaround, a migration checklist. Include before/after numbers if you have them. A small process improvement that stuck is more convincing than a grand redesign that never shipped.

**16. Tell me about a decision you made with incomplete information.**
*Tests: judgment under uncertainty.*
State the missing information, the reversible choice you made, the signal you watched, and how you would have reversed it. Distinguish one-way doors from two-way doors.

### Communication and impact

**17. Tell me about a time you explained something technical to a non-technical person.**
*Tests: clarity, audience awareness.*
Show how you changed the abstraction level, avoided jargon, and checked understanding. A good outcome is a decision the other person could make, not "they said it made sense."

**18. Describe a time you mentored or helped someone grow.**
*Tests: leadership, empathy.*
You do not need a formal title. A code review that taught a pattern, pairing on a bug, or writing a runbook for the next person counts. Explain what you changed in your approach, not just what you knew.

**19. Tell me about a time you used data to change a decision.**
*Tests: evidence, influence.*
Name the metric, how you measured it, what the data showed, and the decision that changed. Be careful with causality: "the deploy correlated with the drop" is not the same as "the deploy caused the drop."

**20. Tell me about a time you delivered bad news or a setback to a stakeholder.**
*Tests: communication under pressure, ownership.*
Show that you communicated early, separated the facts from the speculation, offered options, and followed up. The worst answer is "I waited until I had a fix" — that is usually too late.

---

## Three full example outlines

These are outlines, not scripts. Adapt the details to your own projects and keep the structure.

### Example 1 — Disagreement about the data model

**Prompt:** Tell me about a time you disagreed with a teammate.

**Situation:** In a four-person course project, we were building a task manager. We had one week to finalize the schema and start the API. My teammate wanted to store each task's custom fields in a single JSON column; I wanted normalized tables for the fields we would filter and report on.

**Task:** I owned the database layer, so I needed a decision the team could build on without blocking the frontend work.

**Action:** I did not argue in the chat thread. I built two small spikes against seed data: one JSON-only schema and one normalized schema with a `task_fields` table plus a JSONB column for truly optional metadata. I ran the three queries the product needed — filter by status, filter by assignee, and count tasks per project — and wrote down the query plans and the validation difficulty. Then I put both options in a one-page decision note, proposed a 30-minute call, and asked the teammate to challenge the assumptions. We chose the hybrid: normalized columns for core fields, JSONB for custom fields, with a `CHECK` constraint on the JSON shape at the API boundary.

**Result:** We shipped the API on time. The reporting queries stayed simple, and the teammate reused the hybrid pattern in the next project. I also wrote an ADR so the reasoning was not lost.

**Why it works:** It shows listening, evidence, a small experiment instead of an opinion battle, and a decision that preserved the relationship. The result is concrete without being exaggerated.

### Example 2 — A double-submit bug caught before launch

**Prompt:** Tell me about a time you shipped something with a bug, or caught a serious bug.

**Situation:** Before launching the TaskFlow payment flow, our end-to-end test double-clicked the "Create order" button. It created two orders and would have charged the test card twice. The bug only appeared when the request was slow, which is why manual testing had missed it.

**Task:** I owned the checkout endpoint. I needed to stop the duplicate, confirm the fix under the same conditions, and make sure the failure could not silently return.

**Action:** I reproduced it with a throttled network in Playwright and traced it to a retry that reused the same request without an idempotency key. I added a client-generated idempotency key, a unique constraint on `(user_id, idempotency_key)`, and a `409` response that returns the original order. I disabled the submit button while pending for the UI, but treated that as a UX improvement, not the fix. I added an integration test that fired the request twice concurrently and asserted one order, plus a Playwright test for the slow-network path.

**Result:** The duplicate disappeared under concurrent retries. The launch went out on schedule, and the integration test became part of the checkout suite. I wrote a short note in the team runbook about idempotency at write boundaries.

**Why it works:** It is a real bug with user impact, the fix is layered, and the candidate can explain why the UI fix alone was insufficient. The result is verifiable and modest.

### Example 3 — "Make it faster" with no metric

**Prompt:** Tell me about a time you had to make progress without clear requirements.

**Situation:** During my capstone, my mentor said the app "felt slow" but had no specific page or target. I had two weeks left and could not optimize everything.

**Task:** I needed to turn "slow" into a measurable problem and ship an improvement without derailing the remaining features.

**Action:** I defined a small baseline: Lighthouse on the dashboard, the React Profiler on the task list, and the API latency for the three main endpoints. The data showed two separate issues: an N+1 query fetching labels per task, and a 600 KB chart bundle loaded on the initial route. I wrote a one-page proposal with the two fixes, the expected impact, and what I would not touch. I fixed the N+1 with a single `include`, added an index, moved the chart behind `next/dynamic`, and set a budget: LCP under 2.5 seconds on a throttled connection.

**Result:** LCP dropped from 4.2 seconds to 2.1 seconds, the task-list endpoint went from 41 queries to 6, and the initial bundle shrank by about 40%. I added the budget to the project README so future changes had a target.

**Why it works:** It demonstrates measurement before optimization, scoping, and communication with a stakeholder. The numbers are plausible for a small app and the candidate can explain how they were measured.

---

## Questions to ask interviewers

Pick two or three per conversation. Ask the ones whose answers would actually change your decision.

**About the work**

- What does success look like in the first 90 days?
- What would I own in the first three months? Is there a real project waiting, or is it mostly maintenance?
- What is the balance between new features and technical debt?
- What is the most frustrating part of the codebase right now?

**About engineering practice**

- How does a change get from a pull request to production? How long does that take?
- What does code review look like here? Who reviews, and what is the expected turnaround?
- What does testing look like today? Where does it hurt?
- How do you handle incidents and on-call? What happened in the last one?
- What is a recent technical decision the team debated? How was it resolved?

**About the team and growth**

- How is the team structured, and who would I work with most closely?
- How do you support someone in their first senior-level role? What does mentorship look like?
- What is the biggest source of friction for the team right now?
- Why is this role open? What happened to the previous person?
- What are the biggest risks to the product or team in the next six months?

**About the business**

- How do you decide what to build next?
- Who are the users, and what do they complain about most?
- How does the team measure whether a feature worked?

**Save for the recruiter:** salary, equity, benefits, holiday, remote policy, and notice period. Asking those in the first engineering interview is not fatal, but it uses time you could spend learning whether you want the job.

**Avoid:** questions whose answers are on the first page of the company website, and "What does your company do?" It signals that you did not prepare.

---

## Common mistakes in interviews

- Telling a four-minute project history with no clear result.
- Using "we" for the whole answer, so the interviewer cannot tell what you did.
- Choosing a failure story that is secretly a humblebrag: "I work too hard", "I cared too much."
- Blaming a teammate, manager, or client instead of explaining your part.
- No numbers, no concrete outcome, and no reflection.
- Memorizing a script and falling apart when the interviewer asks a follow-up.
- Reusing the same story for every prompt, even when it does not fit.
- Overclaiming senior-level scope; interviewers probe details until the story collapses.
- Badmouthing a previous employer or teammate.
- Not asking any questions at the end.
- Answering a different question because you wanted to use a prepared story.
- Forgetting to say what you learned or what you now do differently.

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
