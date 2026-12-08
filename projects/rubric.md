# Project Rubric

> **Score yourself honestly before you call a project done.** Then ask someone else — a peer, a mentor, or an AI reviewer — to score it without seeing your score. The gap is the feedback.

## How to score

Each criterion is rated **0–4** and multiplied by its weight. The total is out of 100.

| Rating | Meaning |
|---:|---|
| 0 | Missing or broken |
| 1 | Present but barely works; would embarrass you in a demo |
| 2 | Works, but obvious gaps in quality or edge cases |
| 3 | Solid junior-level work; small issues only |
| 4 | Professional quality; you can defend every decision |

**Target:** 90+ for a portfolio project, 75+ for a learning project you intend to show.

---

## 1. Functionality and scope — 25 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| Core features work end to end | Missing | Partially | Mostly | All, including edge cases | ×3 |
| Scope is controlled | Unfocused | Too big or too small | Reasonable | Deliberately scoped with a cut list | ×2 |
| Data persists correctly | Lost on reload | Inconsistent | Works | Works with migrations and seeds | ×2 |
| Error and empty states | None | One state | Most states | All states, with useful copy | ×3 |

**Score:** ___ / 25

## 2. Code quality and architecture — 15 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| Clear structure and naming | Chaotic | Inconsistent | Clear | Obvious boundaries, easy to navigate | ×2 |
| Types are meaningful | `any` everywhere | Partial | Mostly typed | Strict, no unexplained escapes | ×2 |
| Functions are small and testable | Giant functions | Some extraction | Mostly focused | Clear single responsibility | ×2 |
| No duplicated logic | Copied everywhere | Some duplication | Mostly DRY | Shared abstractions where they earn it | ×1 |
| Dependencies are justified | Random packages | Some unused | Reasonable | Minimal, current, explained | ×1 |

**Score:** ___ / 15

## 3. UX, responsive design, accessibility — 15 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| Works on mobile (375 px) | Broken | Scrolls horizontally | Usable | Designed for mobile | ×2 |
| Keyboard navigation | Impossible | Partial | Works | Logical focus order and visible focus | ×2 |
| Semantics and labels | Div soup | Some semantics | Mostly correct | Landmarks, labels, headings, alt text | ×2 |
| Visual hierarchy and consistency | Chaotic | Inconsistent | Clean | Intentional spacing, type, color | ×1 |
| Loading and feedback | None | Spinners only | Most actions | Optimistic where useful, never ambiguous | ×1 |

**Score:** ___ / 15

## 4. Testing — 15 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| Core logic has unit tests | None | A token test | Good coverage | Edge cases and failure paths | ×3 |
| Critical API paths are integration-tested | None | One happy path | Main paths | Auth, validation, and errors | ×2 |
| One E2E journey works | None | Flaky | Passes locally | Passes in CI | ×2 |
| Tests assert behavior, not implementation | Brittle | Mixed | Mostly behavior | Refactors do not break them | ×2 |

**Score:** ___ / 15

## 5. Security — 10 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| Authentication is correct | None | Custom and risky | Standard library | Sessions, hashing, expiry, revocation | ×2 |
| Authorization is enforced server-side | UI-only | Partial | Most routes | Every read/write checks ownership | ×2 |
| Input is validated | None | Client-only | Server-side | Schema validation at every boundary | ×1 |
| Secrets and headers | Secrets committed | `.env` ignored | Headers present | CSP, rotation plan, no leaks | ×1 |

**Score:** ___ / 10

## 6. Deployment and operations — 10 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| Live URL works | None | Sometimes | Stable | Stable with a custom domain | ×2 |
| CI runs checks | None | Lint only | Lint + test | Lint, typecheck, test, build, deploy | ×2 |
| Observability | None | Console logs | Structured logs | Errors, traces, health check, alerts | ×1 |
| Reproducible setup | Impossible | Missing steps | README works | One command, seeded, documented | ×1 |

**Score:** ___ / 10

## 7. Documentation and communication — 10 points

| Criterion | 0–1 | 2 | 3 | 4 | Weight |
|---|---|---|---|---|---|
| README explains the problem and demo | Missing | Sparse | Complete | Compelling and skimmable | ×2 |
| Architecture and trade-offs are documented | None | A diagram | Explained | Honest trade-offs and alternatives | ×1 |
| Demo video is clear | None | Rambling | Works | 3 minutes, shows the core value | ×1 |
| You can defend the code | Cannot explain | Partially | Mostly | Confidently, including trade-offs | ×1 |

**Score:** ___ / 10

---

## Final score

| Section | Score |
|---|---:|
| Functionality and scope | /25 |
| Code quality and architecture | /15 |
| UX, responsive, accessibility | /15 |
| Testing | /15 |
| Security | /10 |
| Deployment and operations | /10 |
| Documentation and communication | /10 |
| **Total** | **/100** |

## What to fix first

If you score below 75, fix in this order:

1. **Security** — an insecure project is not a portfolio piece.
2. **Functionality** — the core job must work end to end.
3. **Accessibility** — keyboard and mobile are not optional.
4. **Tests** — at least the core logic and one E2E journey.
5. **Documentation** — a reviewer cannot evaluate what they cannot run.

Do not polish the UI while the auth is broken.

## Reviewer notes template

```markdown
### Score: __/100

**Strongest part:**

**Biggest risk:**

**Three specific fixes:**
1.
2.
3.

**Would I hire this person based on this project?** Yes / Not yet / No
**Why:**
```

---

**Back to:** [Projects](README.md) · [Portfolio](01-portfolio.md) · [TaskFlow](02-taskflow.md) · [Capstone](03-capstone.md)
