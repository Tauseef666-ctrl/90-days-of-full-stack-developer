<div align="center">

# 90 Days of Full Stack Development

**From your first HTML tag to a deployed, tested, full-stack application.**

[![Days](https://img.shields.io/badge/plan-90%20days-blue?style=flat-square)](#-curriculum-at-a-glance)
[![Stack](https://img.shields.io/badge/stack-TypeScript%20%C2%B7%20React%20%C2%B7%20Next.js%20%C2%B7%20Node%20%C2%B7%20PostgreSQL-3178c6?style=flat-square)](#-the-stack)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

**Read it as a website:** [tauseef666-ctrl.github.io/90-days-of-full-stack-developer](https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer/)

[Start here](#-start-here) · [Curriculum](#-curriculum-at-a-glance) · [Projects](projects/) · [Resources](LEARN.md) · [Progress](PROGRESS.md)

</div>

> **A note on "mastery".** You cannot master all of full-stack development in 90 days — nobody can. Mastery is built over years of shipping, debugging, reading other people's code, and going deeper. What 90 focused days *can* do is take you from zero to a confident, job-ready junior developer with three real projects, a deployed application, tests, CI/CD, and the map you need to keep growing. This repo is that map. It is honest about the work and structured so you actually finish.

---

## 📚 Table of Contents

- [Why this repo exists](#-why-this-repo-exists)
- [Who this is for](#-who-this-is-for)
- [The stack](#-the-stack)
- [What you will build](#-what-you-will-build)
- [How the 90 days work](#-how-the-90-days-work)
- [Curriculum at a glance](#-curriculum-at-a-glance)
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
├── docs/                      ← study method, getting help, FAQ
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

Contributions are welcome: fix a broken link, improve a day, add a cheatsheet, or suggest a better resource. Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** and **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)** first.

If this repo helps you, consider starring it so other learners can find it.

## 📄 License

Released under the [MIT License](LICENSE). Use it, fork it, teach with it, build on it.

---

<div align="center">

**Day 1 starts now. → [Open Day 1](days/day-01.md)**

</div>
