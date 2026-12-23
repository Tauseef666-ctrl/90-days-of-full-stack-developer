<div align="center">

# 90 Days of Full Stack Development

**A complete, project-based 90-day curriculum that takes you from your first HTML tag to a deployed, tested, full-stack application.**

[![Days](https://img.shields.io/badge/plan-90%20days-blue?style=flat-square)](#-curriculum-at-a-glance)
[![Stack](https://img.shields.io/badge/stack-TypeScript%20%C2%B7%20React%20%C2%B7%20Next.js%20%C2%B7%20Node%20%C2%B7%20PostgreSQL-3178c6?style=flat-square)](#-the-stack)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

**Read it as a website:** [tauseef666-ctrl.github.io/90-days-of-full-stack-developer](https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer/)

[Start here](#-start-here) · [Curriculum](#-curriculum-at-a-glance) · [Projects](projects/) · [Resources](LEARN.md) · [Progress](PROGRESS.md)

**If this helps you, [star the repo](https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer/stargazers) so other learners can find it.**

</div>

> **A note on "mastery".** You cannot master all of full-stack development in 90 days — nobody can. Mastery is built over years of shipping, debugging, reading other people's code, and going deeper. What 90 focused days *can* do is take you from zero to a confident, job-ready junior developer with three real projects, a deployed application, tests, CI/CD, and the map you need to keep growing. This repo is that map. It is honest about the work and structured so you actually finish.

---

## ⚡ 60-second quickstart

1. **Bookmark the site:** [tauseef666-ctrl.github.io/90-days-of-full-stack-developer](https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer/) — every lesson, searchable, with progress saved in your browser.
2. **Open [Day 1](days/day-01.md)** and build your first HTML page. No installs are needed yet; a browser and a text editor are enough.
3. **Make it yours:** fork the repo, tick days in [PROGRESS.md](PROGRESS.md), and copy [templates/daily-note.md](templates/daily-note.md) to `notes/day-01.md`.

```bash
git clone https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer.git
cd 90-days-of-full-stack-developer
```

---

## 📚 Table of Contents

- [60-second quickstart](#-60-second-quickstart)
- [Why this repo exists](#-why-this-repo-exists)
- [Who this is for](#-who-this-is-for)
- [The stack](#-the-stack)
- [What you will build](#-what-you-will-build)
- [How the 90 days work](#-how-the-90-days-work)
- [Curriculum at a glance](#-curriculum-at-a-glance)
- [Day-by-day index](#-day-by-day-index)
- [Start here](#-start-here)
- [The daily loop](#-the-daily-loop)
- [Repository structure](#-repository-structure)
- [Progress tracking](#-progress-tracking)
- [Resources](#-resources)
- [Study rules](#-study-rules)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Why this repo exists

Most "learn full stack in X days" roadmaps are link dumps. They tell you *what* to watch but not *what to build*, *how to know you understood it*, or *what to do when you get stuck*. This repo is different:

- **Every day has one outcome.** A concept to explain, a feature to ship, or a question to answer — not just a video to watch.
- **You build from day one.** The plan follows a 25/75 rule: at most 25% consumption, at least 75% building, debugging, and writing.
- **The projects are real.** You finish with a portfolio site, a production-style full-stack app, and an independently built capstone.
- **It is free-first.** Every core resource is free. Paid books and courses are clearly marked as optional.
- **It is honest.** The schedule is demanding but realistic: 2–3 focused hours per day, 7 days a week, with lighter project/review days.

## 👥 Who this is for

This plan is for you if:

- You are starting from zero, or you know a little HTML/CSS and want a complete path.
- You can commit **2–3 focused hours a day for 90 days** (about 200–270 hours total).
- You want a portfolio that demonstrates real ability, not just certificates.
- You prefer building over passively watching tutorials.
- You are aiming for a **junior frontend, backend, or full-stack role**, freelance work, or your own product.

You do **not** need a computer science degree. You do need:

- A computer with at least 8 GB RAM (16 GB is comfortable).
- A stable internet connection.
- Curiosity, patience, and the willingness to be bad at something for a while.

## 🧰 The stack

One coherent, employable stack instead of a shallow tour of ten tools:

| Layer | Technology (Dec 2026) | Why |
|---|---|---|
| Language | **TypeScript 7** | Type safety, better tooling, industry standard |
| UI | **React 19.3** | The most widely used frontend library |
| Framework | **Next.js 16.5 (App Router)** | Full-stack React with routing, server components, and route handlers |
| Styling | **Tailwind CSS 4.3** + modern CSS | Fast, consistent UI development |
| Runtime | **Node.js 26 LTS** | One language across the stack |
| API | **Express 5** | Learn HTTP and REST without framework magic |
| Database | **PostgreSQL 18** | The default choice for serious relational data |
| ORM | **Prisma 7** (pinned) | Type-safe queries, migrations, and drift detection |
| Auth | **Better Auth 1.7** | The actively developed successor to Auth.js |
| Testing | **Vitest 5 · Testing Library · Playwright 1.65** | Unit, integration, and end-to-end coverage |
| DevOps | **Docker · GitHub Actions · Vercel/Render** | Ship it like a professional |
| Extras | **Zod 4 · Redis · MongoDB · Stripe** | Validation, caching, NoSQL awareness, payments |

> **Versions move fast.** Everything above was verified against npm and the official docs in **December 2026**. The plan teaches concepts that survive version bumps, and [`resources/tools.md`](resources/tools.md) shows how to check the current version of every tool before you install it.

> **Why not just one framework?** You learn Express first so you understand what Next.js abstracts away. You learn SQL before Prisma so you can debug the queries Prisma writes. Fundamentals make frameworks disposable.

## 🏗️ What you will build

| # | Project | Built during | What it proves |
|---|---|---|---|
| 1 | **Personal portfolio** | Weeks 1–3 (revisited Day 89) | Semantic HTML, responsive CSS, accessibility, design craft, deployment |
| 2 | **TaskFlow** — a production-style task manager | Weeks 4–12 | React, TypeScript, REST APIs, PostgreSQL, auth, testing, security, Docker, CI/CD |
| 3 | **Capstone** — your own small SaaS | Week 13 | You can scope, design, build, test, and ship a complete app independently |

Plus four weekly mini-projects: a quiz app, an API dashboard, a movie/recipe explorer, and a design-system rebuild.

## 🗓️ How the 90 days work

| | |
|---|---|
| **Duration** | 90 days (13 weeks) |
| **Daily commitment** | 2–3 focused hours; 3–4 hours on project days |
| **Weekly rhythm** | 6 learning/building days + 1 review/project day |
| **Total effort** | ~200–270 hours |
| **Rest days** | Built into the plan: the Day 7/14/21… project days are lighter. If you miss a day, continue — do not restart. |
| **Output** | 90 daily notes, 3 portfolio projects, 1 deployed app, 1 resume, interview prep |

**The weekly rhythm**

1. **Learn** the day's concepts (45–75 min).
2. **Build** a small, specific thing (60–90 min).
3. **Write** a short note in your own words (10–15 min).
4. **Review** at the end of the week and ship the weekly deliverable.

## 🗺️ Curriculum at a glance

| Week | Days | Theme | Weekly deliverable |
|---:|---|---|---|
| 1 | 1–7 | Web foundations & developer setup | Semantic profile page + Git repo |
| 2 | 8–14 | HTML, CSS & responsive layout | Responsive landing page |
| 3 | 15–21 | Modern CSS, design systems & UI craft | Design system + rebuilt landing page |
| 4 | 22–28 | JavaScript fundamentals | Interactive quiz app |
| 5 | 29–35 | Browser APIs, async JavaScript & testing | API-powered dashboard |
| 6 | 36–42 | TypeScript & React foundations | React task manager |
| 7 | 43–49 | React ecosystem & production patterns | Movie/recipe explorer |
| 8 | 50–56 | Node.js, Express & API design | Production-style REST API |
| 9 | 57–63 | Databases, SQL & data modeling | API + PostgreSQL |
| 10 | 64–70 | Full-stack Next.js & product features | Full-stack SaaS MVP |
| 11 | 71–77 | Testing, security & code quality | Hardened, tested MVP |
| 12 | 78–84 | Docker, CI/CD & deployment | Deployed app with a pipeline |
| 13 | 85–90 | Capstone, portfolio & career | Capstone + portfolio + interview prep |

The full day-by-day plan lives in **[CURRICULUM.md](CURRICULUM.md)**. Each day has its own page in [`days/`](days/), and each week has an overview in [`weeks/`](weeks/).

## 📅 Day-by-day index

All 90 lessons, grouped by week. Week overviews live in [`weeks/`](weeks/).

<details>
<summary><strong>Week 1 — Web foundations & developer setup</strong> · Days 1–7</summary>

| Day | Lesson |
|---:|---|
| 1 | [How the web works & your first page](days/day-01.md) |
| 2 | [Set up a professional developer environment](days/day-02.md) |
| 3 | [Semantic HTML and document structure](days/day-03.md) |
| 4 | [Git, GitHub, and your first real commits](days/day-04.md) |
| 5 | [Links, images, lists, and file paths](days/day-05.md) |
| 6 | [Accessibility foundations](days/day-06.md) |
| 7 | [Project day: ship the profile page](days/day-07.md) |

</details>

<details>
<summary><strong>Week 2 — HTML, CSS & responsive layout</strong> · Days 8–14</summary>

| Day | Lesson |
|---:|---|
| 8 | [Forms part 1: inputs and labels](days/day-08.md) |
| 9 | [Forms part 2: groups, errors, and choices](days/day-09.md) |
| 10 | [CSS fundamentals: cascade, specificity, box model](days/day-10.md) |
| 11 | [Typography, spacing, and visual rhythm](days/day-11.md) |
| 12 | [Flexbox: one-dimensional layout](days/day-12.md) |
| 13 | [CSS Grid: two-dimensional layout](days/day-13.md) |
| 14 | [Project day: responsive landing page](days/day-14.md) |

</details>

<details>
<summary><strong>Week 3 — Modern CSS, design systems & UI craft</strong> · Days 15–21</summary>

| Day | Lesson |
|---:|---|
| 15 | [Fluid responsive design and container queries](days/day-15.md) |
| 16 | [Modern CSS: custom properties, nesting, and :has()](days/day-16.md) |
| 17 | [Motion: transitions, keyframes, and restraint](days/day-17.md) |
| 18 | [Design tokens and a small design system](days/day-18.md) |
| 19 | [Tailwind CSS 4: utility-first styling](days/day-19.md) |
| 20 | [Web performance and image strategy](days/day-20.md) |
| 21 | [Project day: design system rebuild](days/day-21.md) |

</details>

<details>
<summary><strong>Week 4 — JavaScript fundamentals</strong> · Days 22–28</summary>

| Day | Lesson |
|---:|---|
| 22 | [JavaScript fundamentals: values, types, and operators](days/day-22.md) |
| 23 | [Control flow, functions, scope, and closures](days/day-23.md) |
| 24 | [Arrays and objects: map, filter, reduce](days/day-24.md) |
| 25 | [The DOM: selection, events, and rendering](days/day-25.md) |
| 26 | [Forms, validation, and localStorage](days/day-26.md) |
| 27 | [Errors, debugging, and DevTools](days/day-27.md) |
| 28 | [Project day: ship the quiz app](days/day-28.md) |

</details>

<details>
<summary><strong>Week 5 — Browser APIs, async JavaScript & testing</strong> · Days 29–35</summary>

| Day | Lesson |
|---:|---|
| 29 | [Modules, npm, and Vite](days/day-29.md) |
| 30 | [Async JavaScript: promises and the event loop](days/day-30.md) |
| 31 | [Fetch, HTTP, and REST](days/day-31.md) |
| 32 | [APIs in practice: auth, pagination, and rate limits](days/day-32.md) |
| 33 | [Browser storage and caching](days/day-33.md) |
| 34 | [Testing with Vitest](days/day-34.md) |
| 35 | [Project day: API dashboard](days/day-35.md) |

</details>

<details>
<summary><strong>Week 6 — TypeScript & React foundations</strong> · Days 36–42</summary>

| Day | Lesson |
|---:|---|
| 36 | [TypeScript fundamentals](days/day-36.md) |
| 37 | [Generics, utility types, and type-safe APIs](days/day-37.md) |
| 38 | [React fundamentals: components and JSX](days/day-38.md) |
| 39 | [State, events, and controlled forms](days/day-39.md) |
| 40 | [Effects, refs, and the Rules of React](days/day-40.md) |
| 41 | [Composition, custom hooks, and context](days/day-41.md) |
| 42 | [Project day: typed React task manager](days/day-42.md) |

</details>

<details>
<summary><strong>Week 7 — React ecosystem & production patterns</strong> · Days 43–49</summary>

| Day | Lesson |
|---:|---|
| 43 | [Routing with React Router](days/day-43.md) |
| 44 | [Server state with TanStack Query](days/day-44.md) |
| 45 | [Choosing a state management approach](days/day-45.md) |
| 46 | [Forms and validation with React Hook Form + Zod](days/day-46.md) |
| 47 | [Styling and accessible components with shadcn/ui](days/day-47.md) |
| 48 | [Testing React with Testing Library and MSW](days/day-48.md) |
| 49 | [Project day: routed explorer app](days/day-49.md) |

</details>

<details>
<summary><strong>Week 8 — Node.js, Express & API design</strong> · Days 50–56</summary>

| Day | Lesson |
|---:|---|
| 50 | [The Node.js runtime](days/day-50.md) |
| 51 | [HTTP and Express 5 fundamentals](days/day-51.md) |
| 52 | [REST API design](days/day-52.md) |
| 53 | [Middleware, validation, and error handling](days/day-53.md) |
| 54 | [Authentication and authorization](days/day-54.md) |
| 55 | [Uploads, email, rate limits, and hardening](days/day-55.md) |
| 56 | [Project day: production-style REST API](days/day-56.md) |

</details>

<details>
<summary><strong>Week 9 — Databases, SQL & data modeling</strong> · Days 57–63</summary>

| Day | Lesson |
|---:|---|
| 57 | [SQL fundamentals](days/day-57.md) |
| 58 | [Joins, aggregation, and subqueries](days/day-58.md) |
| 59 | [Schema design and normalization](days/day-59.md) |
| 60 | [Indexes, query plans, and transactions](days/day-60.md) |
| 61 | [Prisma 7: schema, migrations, and queries](days/day-61.md) |
| 62 | [MongoDB and Redis: knowing the alternatives](days/day-62.md) |
| 63 | [Project day: API + PostgreSQL](days/day-63.md) |

</details>

<details>
<summary><strong>Week 10 — Full-stack Next.js & product features</strong> · Days 64–70</summary>

| Day | Lesson |
|---:|---|
| 64 | [Next.js 16 App Router foundations](days/day-64.md) |
| 65 | [Server Components, streaming, and caching](days/day-65.md) |
| 66 | [Route handlers and Server Actions](days/day-66.md) |
| 67 | [Authentication with Better Auth](days/day-67.md) |
| 68 | [Product features: dashboard, search, and optimistic UI](days/day-68.md) |
| 69 | [Payments with Stripe](days/day-69.md) |
| 70 | [Project day: deploy the SaaS MVP](days/day-70.md) |

</details>

<details>
<summary><strong>Week 11 — Testing, security & code quality</strong> · Days 71–77</summary>

| Day | Lesson |
|---:|---|
| 71 | [Testing strategy: what to test and what not to](days/day-71.md) |
| 72 | [Integration tests with a real database](days/day-72.md) |
| 73 | [End-to-end tests with Playwright](days/day-73.md) |
| 74 | [The OWASP Top 10 in your own app](days/day-74.md) |
| 75 | [Authorization, secrets, and security headers](days/day-75.md) |
| 76 | [Code quality: lint, format, and strict types](days/day-76.md) |
| 77 | [Project day: harden TaskFlow](days/day-77.md) |

</details>

<details>
<summary><strong>Week 12 — Docker, CI/CD & deployment</strong> · Days 78–84</summary>

| Day | Lesson |
|---:|---|
| 78 | [Docker fundamentals](days/day-78.md) |
| 79 | [Docker Compose: the whole stack](days/day-79.md) |
| 80 | [GitHub Actions: a real CI pipeline](days/day-80.md) |
| 81 | [Deployment: production, domains, and rollbacks](days/day-81.md) |
| 82 | [Observability: logs, errors, and alerts](days/day-82.md) |
| 83 | [Performance and caching under load](days/day-83.md) |
| 84 | [Project day: ship with a pipeline](days/day-84.md) |

</details>

<details>
<summary><strong>Week 13 — Capstone, portfolio & career</strong> · Days 85–90</summary>

| Day | Lesson |
|---:|---|
| 85 | [Capstone: scope, spec, and architecture](days/day-85.md) |
| 86 | [Capstone sprint 1: auth and the spine](days/day-86.md) |
| 87 | [Capstone sprint 2: the differentiator](days/day-87.md) |
| 88 | [Capstone sprint 3: quality and security](days/day-88.md) |
| 89 | [Portfolio, resume, and demo](days/day-89.md) |
| 90 | [Interview prep and the next 90 days](days/day-90.md) |

</details>

## 🚀 Start here

### 1. Fork and clone

```bash
# Clone the repo (fork it first if you want your own copy to commit to):
git clone https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer.git
cd 90-days-of-full-stack-developer
```

### 2. Read the plan

- Read **[ROADMAP.md](ROADMAP.md)** for the big picture.
- Skim **[CURRICULUM.md](CURRICULUM.md)** so you know where you are going.
- Read **[docs/study-method.md](docs/study-method.md)** for how to study effectively.

### 3. Set up your tools

Follow **[Day 2](days/day-02.md)** — it walks you through VS Code, Node.js (via `nvm`), Git, and browser DevTools.

### 4. Start Day 1

Open **[days/day-01.md](days/day-01.md)** and begin. Tick it off in **[PROGRESS.md](PROGRESS.md)** when you finish.

### 5. Create your notes folder

Use **[templates/daily-note.md](templates/daily-note.md)** for every day. Your notes are the proof of your learning — future-you will thank present-you.

## 🔁 The daily loop

```text
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   LEARN     │ →  │    BUILD    │ →  │    NOTE     │ →  │   REVIEW    │
│  45–75 min  │    │  60–90 min  │    │  10–15 min  │    │  10–15 min  │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
   Read/watch      Write code,        Explain it        Quiz yourself,
   one resource    break it, fix it   in your words     commit, plan tomorrow
```

**Rules that make it work**

- **One resource at a time.** Do not collect 12 tutorials. Finish one, then build.
- **Type every example.** Do not copy-paste. Type it, run it, break it, fix it.
- **Commit every day.** Even a note or a small fix. Your GitHub graph is a diary.
- **Explain before you move on.** If you cannot explain it simply, you do not know it yet.
- **Ship ugly things.** A deployed ugly project beats a perfect local one.
- **Ask better questions.** See **[docs/getting-help.md](docs/getting-help.md)**.

## 📁 Repository structure

```text
90-days-of-full-stack-developer/
├── README.md                  ← you are here
├── ROADMAP.md                 ← the big picture + Mermaid map
├── CURRICULUM.md              ← all 90 days in one table
├── PROGRESS.md                ← checkbox tracker
├── LEARN.md                   ← curated master resource library
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
├── days/                      ← day-01.md … day-90.md
├── weeks/                     ← week-01.md … week-13.md
├── projects/                  ← project briefs + rubrics
├── cheatsheets/               ← git, JS, React, SQL, Docker, security…
├── interview/                 ← JS, React, backend, behavioral, system design
├── resources/                 ← courses, books, YouTube, practice, tools, glossary
├── templates/                 ← daily note, weekly review, project README
├── docs/                      ← study method, getting help, FAQ, good first issues
├── website/                   ← Astro source for the public site (generated from this repo)
└── notes/                     ← your own daily notes (start here!)
```

## 📈 Progress tracking

- **[PROGRESS.md](PROGRESS.md)** — tick off each day, project milestone, and habit.
- **GitHub commits** — one commit per day is the simplest streak tracker.
- **Weekly review** — use **[templates/weekly-review.md](templates/weekly-review.md)** every seventh day.
- **Public accountability** — post your weekly deliverable on X/LinkedIn with `#90DaysOfFullStack`. Optional, but it works.

## 📚 Resources

- **[LEARN.md](LEARN.md)** — the master list of courses, docs, books, and channels.
- **[resources/](resources/)** — categorized: [courses](resources/courses.md), [YouTube](resources/youtube.md), [books](resources/books.md), [practice](resources/practice.md), [tools](resources/tools.md), [newsletters](resources/newsletters.md), [AI coding](resources/ai-coding.md), [glossary](resources/glossary.md).
- **[cheatsheets/](cheatsheets/)** — quick reference for every major topic.
- **[interview/](interview/)** — question banks and a preparation plan.

Every core resource is free. If a link breaks or a paid resource is mislabeled, please open an issue — see [CONTRIBUTING.md](CONTRIBUTING.md).

## 🌐 Website

The curriculum is also published as a searchable website with progress tracking, cheatsheets, interview banks, and the full project library:

**[tauseef666-ctrl.github.io/90-days-of-full-stack-developer](https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer/)**

The site is generated from this repository's Markdown — there is no second copy of the content. The Astro source lives in [`website/`](website/), and [`.github/workflows/deploy-site.yml`](.github/workflows/deploy-site.yml) rebuilds and deploys it on every push to `main`.

## 🧠 Study rules

1. **Build more than you watch.** 25% input, 75% output.
2. **Struggle first, then ask.** Spend 20–30 minutes debugging before searching for the answer.
3. **Use AI as a tutor, not a crutch.** Ask it to explain, quiz you, or review your code. Never paste code you cannot explain. See **[docs/using-ai.md](docs/using-ai.md)**.
4. **Take breaks.** 50 minutes on, 10 minutes off. Walk. Sleep is part of the curriculum.
5. **Compare yourself only to yesterday-you.** The plan is a guide, not a race.
6. **Finish.** A finished small project teaches more than an abandoned ambitious one.

## 🤝 Contributing

Contributions are welcome: fix a broken link, improve a day, add a cheatsheet, or suggest a better resource. Start with **[docs/GOOD_FIRST_ISSUES.md](docs/GOOD_FIRST_ISSUES.md)** for five concrete first PRs, then read **[CONTRIBUTING.md](CONTRIBUTING.md)** and **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)**.

If this repo helps you, consider [starring it](https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer/stargazers) so other learners can find it.

## 📄 License

Released under the [MIT License](LICENSE). Use it, fork it, teach with it, build on it.

---

<div align="center">

**Day 1 starts now. → [Open Day 1](days/day-01.md)**

</div>
