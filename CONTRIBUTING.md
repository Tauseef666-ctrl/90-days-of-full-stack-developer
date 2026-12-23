# Contributing

Thanks for wanting to make this repo better. It is a learning resource, so the bar is **clarity and accuracy**, not volume.

## Ways to contribute

New here? **[docs/GOOD_FIRST_ISSUES.md](docs/GOOD_FIRST_ISSUES.md)** lists five concrete starter tasks with exact files and acceptance criteria.

| Contribution | What it looks like |
|---|---|
| **Fix a broken link** | The highest-value, lowest-effort PR. Include the replacement URL and one line on why it is equivalent. |
| **Update outdated content** | A framework changed, a version moved, a tutorial disappeared. Link the official source in the PR. |
| **Improve a day** | Better build task, clearer explanation, a missing pitfall, a stronger self-check question. |
| **Add a cheatsheet** | A genuinely useful quick reference that does not duplicate an existing one. |
| **Add an interview question** | A real question you were asked, with a concise, correct answer. |
| **Fix a typo or formatting issue** | Always welcome. Small PRs are easy to review. |
| **Translate** | Open an issue first so we can agree on the folder structure (`translations/<lang>/`). |

## What we will not accept

- Link dumps with no explanation of when to use the resource.
- Paid resources presented as required, or affiliate links.
- AI-generated filler that restates the heading.
- "Learn 10 frameworks in 10 hours" content.
- Tutorials that teach deprecated patterns (Pages Router as the default, class components as the default, `tailwind.config.js` as required in v4, Auth.js for new projects, Prisma 8 RC as stable).
- Content that encourages testing systems you do not own or have permission to test.

## Resource standards

Before adding a resource, check all five:

1. **Free or clearly labeled paid.** Core resources must be free or free to audit.
2. **Current.** Check the publication/update date against the current major version. If it teaches an older version, say so explicitly and explain what still transfers.
3. **Specific.** Link to the page that teaches the thing, not a channel homepage, unless the homepage is genuinely the best entry point.
4. **Exercises or output.** Prefer resources that make the learner build something.
5. **Better than the official docs for this job.** If the official docs are just as good, link the docs.

Every resource entry should answer: **who is this for, and when should they use it?**

## Repository conventions

### File naming

- Days: `days/day-01.md` … `days/day-90.md` (zero-padded).
- Weeks: `weeks/week-01.md` … `weeks/week-13.md`.
- Lowercase, hyphen-separated for everything else: `node-express.md`, `system-design.md`.

### Day file frontmatter

```yaml
---
day: 1
week: 1
phase: Foundations
title: "How the web works"
estimated_time: "2–3 h"
---
```

### Internal links

- Use relative links: `[Day 2](day-02.md)`, `[Curriculum](../CURRICULUM.md)`.
- Every file must link back to its index.
- Do not link to a file that does not exist yet. If you are adding a future file, add the link in the same PR.

### Style

- Direct, second person: "Build a form", not "the student will build a form".
- Short paragraphs. Tables for comparisons. Code blocks for anything runnable.
- Explain **why** before **how**.
- No emoji spam. One emoji in a heading is fine.
- Use `–` for ranges, `→` for sequences, and fenced code blocks with a language tag.
- Do not claim mastery or guarantees. This is a study plan, not a certification.

### Code in examples

- Use the stack versions in [`resources/tools.md`](resources/tools.md).
- Prefer TypeScript in React/Next examples; plain JavaScript is fine in the JavaScript week.
- Every code block should run as written, or clearly state what is omitted.
- Never include real secrets, tokens, or personal data.

## Commit messages

Use short, imperative messages:

```text
fix: correct Prisma 7 install command
docs: add Week 7 review questions
feat: add SQL joins cheatsheet
chore: update Next.js version reference
```

## Pull request process

1. Open an issue for anything larger than a typo, so we can agree on the approach.
2. Fork the repo and create a branch: `git checkout -b fix/prisma-install`.
3. Make one focused change per PR.
4. Check internal links and run a spellcheck if your editor has one.
5. Fill in the PR template: what changed, why, and how you verified it.
6. Link the issue the PR closes.
7. Be patient. Reviews are done by volunteers.

### Review checklist for contributors

- [ ] The change is accurate for the stack version it claims to support.
- [ ] All links resolve, and paid resources are labeled.
- [ ] The file links back to its index.
- [ ] No secrets, personal data, or copyrighted material copied without attribution.
- [ ] The tone matches the rest of the repo.
- [ ] The diff is small enough to review in one sitting.

## Code of conduct

By participating, you agree to follow [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Be kind, assume good intent, and critique the work rather than the person.

## Recognition

Contributors are credited in the PR and, for substantial contributions, in the relevant file's footer. If you would like your name removed, open an issue and it will be handled promptly.

---

**Back to:** [README](README.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [License](LICENSE)
