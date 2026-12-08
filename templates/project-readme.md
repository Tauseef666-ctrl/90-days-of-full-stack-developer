# Project README Template

Every project in this repo should have a README that a recruiter can skim in 60 seconds and an engineer can run in 5 minutes.

```markdown
# <Project Name>

> One sentence: what it does and who it is for.

[Live demo](https://...) · [Video walkthrough](https://...) · [Case study](https://...)

![Screenshot or short GIF](./docs/screenshot.png)

## The problem

<2–4 sentences. What problem exists, and why does this project solve it?
Avoid "I built this to learn React" as the only reason.>

## Features

- [ ] Feature one — what the user can do
- [ ] Feature two
- [ ] Feature three

## Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | | |
| Backend | | |
| Database | | |
| Auth | | |
| Testing | | |
| Deployment | | |

## Architecture

<A small diagram. Mermaid, Excalidraw, or a photo of a napkin. Show the
client, server, database, and any external services.>

```mermaid
flowchart LR
    U[User] --> C[Next.js client]
    C --> A[Server actions / API]
    A --> D[(PostgreSQL)]
    A --> S[Stripe]
```

## Decisions and trade-offs

| Decision | Alternative | Why I chose this | What I gave up |
|---|---|---|---|
| | | | |

<This is the section interviewers care about. Show that you can reason, not
just follow a tutorial.>

## Getting started

### Prerequisites

- Node 26 LTS
- pnpm 12
- Docker (for PostgreSQL)
- A `.env` file based on `.env.example`

### Run locally

```bash
git clone <repo>
cd <project>
pnpm install
cp .env.example .env
docker compose up -d db
pnpm db:migrate
pnpm db:seed
pnpm dev
```

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Session signing secret |
| `STRIPE_SECRET_KEY` | No | Test-mode key for payments |

**Never commit `.env`.** Use `.env.example` with placeholder values.

## Testing

```bash
pnpm test          # unit + integration
pnpm test:e2e      # Playwright
pnpm lint
pnpm typecheck
```

What is tested, and what is deliberately not:

- Unit: <...>
- Integration: <...>
- E2E: <the critical journeys>
- Not tested: <and why that is an acceptable trade-off>

## Performance and accessibility

- Lighthouse: Performance __ / Accessibility __ / Best Practices __ / SEO __
- Keyboard navigation: <works / known gaps>
- Screen reader: <tested with which tool>
- Core Web Vitals: LCP __, CLS __, INP __

## What I would do differently

<3–5 honest bullets. This section proves you learned something.>

## What I learned

<The one concept this project forced you to understand deeply.>

## License

MIT (or your choice).
```

## README checklist

- [ ] The first screen explains what it is and shows a live link.
- [ ] A screenshot or GIF is visible without scrolling.
- [ ] Setup works from a clean clone on a machine that is not yours.
- [ ] `.env.example` exists and the real `.env` is gitignored.
- [ ] The architecture diagram matches the code.
- [ ] The trade-offs section is honest.
- [ ] Tests can be run with one command.
- [ ] The "what I would do differently" section is specific.
- [ ] No secrets, personal data, or broken links.

---

**Back to:** [Templates](README.md) · [Projects](../projects/) · [README](../README.md)
