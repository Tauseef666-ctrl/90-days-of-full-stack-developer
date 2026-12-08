# 🏗️ Projects

> **Three projects, built in public, deployed, and documented.** These are not tutorials you follow. They are briefs you satisfy — with your own decisions, your own bugs, and your own README.

## The three projects

| # | Project | Built during | What it proves |
|---|---|---|---|
| 1 | [Personal portfolio](01-portfolio.md) | Weeks 1–3, revisited Day 89 | Semantic HTML, responsive CSS, accessibility, design craft, deployment |
| 2 | [TaskFlow](02-taskflow.md) | Weeks 4–12, evolving each phase | React, TypeScript, APIs, PostgreSQL, auth, testing, security, Docker, CI/CD |
| 3 | [Capstone](03-capstone.md) | Week 13 | You can scope, design, build, test, and ship a complete app independently |

Plus weekly mini-projects that are deliberately disposable: a quiz app, an API dashboard, a movie/recipe explorer, and a design-system rebuild. They are practice, not portfolio pieces — unless one turns out well.

## How project work fits the 90 days

| Day type | Project work |
|---|---|
| Regular learning day | A small exercise that becomes a piece of the current project |
| Day 7, 14, 21… | Ship the weekly deliverable, write the README, deploy |
| Week 11 | Harden TaskFlow: tests, security, code quality |
| Week 12 | Containerize, add CI/CD, deploy, monitor |
| Week 13 | Capstone sprint + portfolio + interview prep |

**One rule:** every project must be **deployed** and have a **README** before it counts. A localhost project is a exercise, not a project.

## What every project needs

- [ ] A live URL that works on a phone.
- [ ] A public repo with a clean history (one commit per meaningful change).
- [ ] A README following [`templates/project-readme.md`](../templates/project-readme.md).
- [ ] A screenshot or short GIF at the top of the README.
- [ ] Setup instructions that work from a clean clone.
- [ ] An `.env.example` and no committed secrets.
- [ ] Tests where they add confidence (see the rubric).
- [ ] A "what I would do differently" section that is honest.

## How you are evaluated

Use the [project rubric](rubric.md). Score yourself before you call a project done. Ask a friend or an AI reviewer to score it too; the gap between your score and theirs is the most useful feedback you will get.

| Score | Meaning |
|---:|---|
| 90–100 | Portfolio-ready. You can defend every decision. |
| 75–89 | Strong junior project. Fix the flagged gaps. |
| 60–74 | Functional but not yet credible. Needs polish and tests. |
| Below 60 | Finish the core features before adding anything new. |

## Scope discipline

The most common failure is an ambitious project that never ships. Use this filter for every feature:

1. **Does the user need it for the core job?** If no, cut it.
2. **Can you build it in the time you have?** If no, cut it or simplify it.
3. **Can you test it?** If no, redesign it until you can.
4. **Would you be comfortable explaining it in an interview?** If no, it is too copied or too complex.

Ship the smallest version that solves the problem. Then improve it.

## Project presentation

At the end of each project, prepare a 3-minute demo:

1. **The problem** (15 s): who has it and why it matters.
2. **The demo** (90 s): the core flow, on a phone-sized viewport.
3. **One hard decision** (45 s): the trade-off you made and why.
4. **What you would do next** (30 s): one improvement, not a wish list.

Record it. Watch it. You will immediately see what to fix.

---

**Back to:** [README](../README.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)
