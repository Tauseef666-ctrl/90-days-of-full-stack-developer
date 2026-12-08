# 🧠 How to Study So It Actually Sticks

> **You are not here to consume 90 days of content. You are here to change how you think and what you can build.** This page is the operating manual for the daily loop.

## The 25/75 rule

At most **25% of your time** goes to reading and watching. At least **75%** goes to building, debugging, and explaining.

| Activity | Feels like | Actually is |
|---|---|---|
| Watching a tutorial at 2× | Productive | Entertainment with extra steps |
| Typing examples from a tutorial | Somewhat productive | Transcription |
| Rebuilding an example from memory | Uncomfortable | Learning |
| Breaking the example and fixing it | Frustrating | Deep learning |
| Explaining it to someone else | Exposing | Mastery check |

If a day goes by and you only watched videos, you did not study. You watched.

## The daily loop (2–3 hours)

| Block | Time | What you do |
|---|---:|---|
| **Prime** | 5 min | Read the day's outcome and self-check questions *before* the material. |
| **Learn** | 45–60 min | One resource, one pass. Take sparse notes. Do not highlight. |
| **Build** | 60–90 min | Close the resource and build the day's task. Struggle first. |
| **Note** | 10 min | Explain the concept in your own words, plus one thing that surprised you. |
| **Review** | 10 min | Answer the self-check questions, commit, update `PROGRESS.md`, plan tomorrow. |

Use a timer. When the timer ends, stop and write down where you are. A clean stopping point is a gift to tomorrow-you.

## Retrieval practice beats rereading

Rereading notes feels good and does almost nothing. Instead:

1. **Close the notes.**
2. **Write down everything you remember** on a blank page.
3. **Open the notes and compare.** The gaps are your study list.
4. **Re-test in 2 days, then 7, then 21.**

This is why every day file ends with self-check questions. Do them without looking. If you get 2/4, reread only the missing parts.

## Spaced repetition schedule

| When | What |
|---|---|
| Same day | Self-check questions |
| Day +2 | Re-explain the concept out loud in 2 minutes |
| Day +7 | Rebuild the smallest exercise from scratch |
| Day +21 | Use it in a project without notes |
| Day +60 | Teach it to someone else |

Add a "revisit" list to your notes. Every Sunday, pick two items and redo them. Ten minutes of spaced review beats an hour of re-watching.

## Note-taking that works

Use [`templates/daily-note.md`](../templates/daily-note.md). Keep it short:

```markdown
## Day 12 — Flexbox

**What I built:** A responsive nav bar and a card grid.

**The idea in my own words:**
Flexbox distributes space along one axis. `justify-content` controls the main axis,
`align-items` the cross axis. `flex: 1` means "grow to fill available space".

**What surprised me:** `gap` works in Flexbox now; I was still using margins.

**What I got wrong:** I set `height: 100%` on a child whose parent had no height.

**Question for tomorrow:** How does `flex-basis: 0` differ from `auto`?
```

Rules:
- **Your words, not the instructor's.**
- **One concept per note.** If it needs three headings, it is three notes.
- **Include the bug you fixed.** Bugs are the best notes.
- **Link the source.** Future-you will want the exact page.

## Timeboxing and focus

- **50/10:** 50 minutes focused, 10 minutes away from the screen. Repeat.
- **One tab rule:** one tutorial, one editor, one docs page. Close the other 30 tabs.
- **Phone in another room.** Willpower is a bad strategy; environment is a good one.
- **Music without lyrics** for deep work, if you need music at all.
- **Stop while it is still slightly interesting.** It makes starting tomorrow easier.

## The weekly review (30–45 minutes)

Every seventh day:

1. **Ship** the weekly deliverable, even if it is ugly. Deploy it.
2. **Write** a README with the problem, stack, decisions, and what you would change.
3. **Answer** the week's review questions in [`weeks/`](../weeks/).
4. **Audit** your notes: what is still fuzzy?
5. **Update** `PROGRESS.md` and plan the next week.
6. **Rest** for the remainder of the day. Rest is part of the schedule.

## When you feel behind

You will. The plan is 90 days; life is not.

| Situation | Do this |
|---|---|
| Missed one day | Continue where you left off. Do not double up. |
| Missed a week | Move the schedule, not the sequence. Repeat the last project day. |
| A concept is not clicking | Go one dependency upstream (see `ROADMAP.md`). Do not restart the whole plan. |
| Burnt out | Take two days completely off. No tutorials, no "light reading". Then return to an easy project day. |
| Comparing yourself to Twitter | Close the tab. Compare to yesterday-you. |
| Tutorial hell | Build something with no tutorial for three days. It will feel awful and work. |

**The only real failure mode is stopping and calling it a failure.** A 120-day finish beats a 30-day quit.

## Motivation is unreliable; systems are not

- **Same time, same place.** A dedicated study hour beats "when I feel like it".
- **Start with the smallest step.** Open the editor and write one line. Motivation follows action.
- **Public commitment.** Post your weekly deliverable. `#90DaysOfFullStack`.
- **Track streaks, not hours.** A 20-minute day keeps the habit alive.
- **Keep a "done" list.** On bad days, read what you have already built.

## Sleep, exercise, and the brain

This is not wellness advice; it is performance advice.

- **7–9 hours of sleep.** Memory consolidation happens while you sleep. All-nighters are a net loss.
- **Walk 20 minutes a day.** Debugging problems often resolve on a walk.
- **Eat before a deep-work block.** Low blood sugar feels like confusion.
- **Take real breaks.** Scrolling is not rest. Stand up, look outside, move.

## A realistic week

| Day | Focus | Hours |
|---|---|---|
| Mon–Fri | Daily lesson + build | 2–2.5 |
| Sat | Project day + weekly review | 3–4 |
| Sun | Rest or 1 hour of catch-up | 0–1 |

That is roughly **15–18 hours per week**, or **200–230 hours** over 13 weeks. If you only have 1 hour a day, the plan still works; it takes longer. Adjust the calendar, not the standard.

## The one question to ask every day

> **"What can I build now that I could not build yesterday?"**

If you have an answer, the day was a success. If you do not, change what you are doing tomorrow.

---

**Back to:** [README](../README.md) · [Curriculum](../CURRICULUM.md) · [Getting help](getting-help.md) · [Using AI](using-ai.md)
