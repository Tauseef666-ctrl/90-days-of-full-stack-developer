# Good first issues

Five concrete starter tasks for a first pull request. Each one is small, has a clear acceptance bar, and does not require rewriting curriculum content. Read [CONTRIBUTING.md](../CONTRIBUTING.md) first, then pick one and open a focused PR.

If you want to claim a task, open an issue using the title in **bold** (or comment on an existing one), then link it from your PR.

## 1. Fill the missing glossary entries

**Files:** [`resources/glossary.md`](../resources/glossary.md), [`resources/README.md`](../resources/README.md)

**The gap:** The "Terms by week" table names terms that have no entry in the A–Z tables — for example, `DNS` and `semantic HTML` are listed for Week 1 but are not defined above. The page says "80+ terms" while `resources/README.md` says "70+ terms".

**What to do:**
- Add one-sentence definitions for at least three missing terms from "Terms by week" (keep the A–Z tables alphabetical).
- Reconcile the term count in `resources/README.md` with the actual number of entries.

**Done when:** The new terms appear in the A–Z tables, the "Terms by week" names resolve to real entries, and both files agree on the count.

## 2. Align issue-template labels with the repo's labels

**Files:** [`.github/ISSUE_TEMPLATE/bug_report.yml`](../.github/ISSUE_TEMPLATE/bug_report.yml), [`.github/ISSUE_TEMPLATE/resource_suggestion.yml`](../.github/ISSUE_TEMPLATE/resource_suggestion.yml)

**The gap:** The bug report template requests a `content` label and the resource suggestion template requests a `resource` label. Neither label exists in the repository, so GitHub cannot apply them automatically.

**What to do:**
- Update the templates to use existing labels (`bug`, `enhancement`, `question`, etc.), or ask a maintainer to create `content` and `resource` if you prefer to keep those names.
- Open the issue chooser and confirm both forms still render and submit correctly.

**Done when:** Every label listed in `.github/ISSUE_TEMPLATE/*.yml` exists in the repository's label list.

## 3. Add website checks to the pull-request template

**File:** [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md)

**The gap:** The PR template asks contributors to check links and content, but not to verify the generated site or the local link crawler. Markdown changes can affect the live site.

**What to do:**
- Add two checkboxes under "How did you verify it?":
  - the change builds the site (`cd website && npm run build`) when Markdown or site files change;
  - internal links pass (`npm run check:links`) when links or routes change.
- Link to [`website/README.md`](../website/README.md) for the commands.

**Done when:** The new checkboxes are clear, use the existing checklist style, and the template still has one focused verification section.

## 4. Audit one resource file's links

**Files:** one of [`resources/courses.md`](../resources/courses.md), [`resources/youtube.md`](../resources/youtube.md), [`resources/books.md`](../resources/books.md), or another file in [`resources/`](../resources/README.md)

**The gap:** Links were checked in December 2026, but external resources move and get renamed. A focused link audit is one of the highest-value small contributions.

**What to do:**
- Pick **one** resource file and open every link in it.
- Fix any dead, redirected-to-something-else, or mislabeled link with the current official URL.
- Keep the existing curation rules: free-first, clearly label paid resources, and do not add unrelated new resources.

**Done when:** Every link in that file resolves to the intended page, descriptions match what is linked, and the PR lists the URLs you checked.

## 5. Pin the Node version for the website

**Files:** `.nvmrc` (new), [`website/README.md`](../website/README.md)

**The gap:** The deploy workflow builds the site with Node 26, but a contributor cloning the repo has no local version hint and `website/README.md` does not state the requirement.

**What to do:**
- Add a `.nvmrc` containing `26` at the repository root.
- Add a one-line requirement in `website/README.md` noting Node 26 (matching `.github/workflows/deploy-site.yml`).

**Done when:** `nvm use` selects Node 26 for a contributor who uses nvm, and the website README states the same version as the workflow.

## Roadmap

The learner roadmap — the 13-week sequence and what to study after Day 90 — lives in [ROADMAP.md](../ROADMAP.md). The repository maintenance roadmap is intentionally small:

- **Now (v1.0.0):** keep the 90-day curriculum, generated site, and links accurate; triage issues and link-check failures.
- **Next:** close the good first issues above; keep the weekly Markdown link check green and the Pages deployment healthy.
- **Later (when someone wants to own it):** a formal Lighthouse/axe audit, a custom domain, and translations if a maintainer steps up.

Nothing on this page is a promise of a deadline. Small, accurate contributions beat a large unfinished plan.

---

**Back to:** [Contributing](../CONTRIBUTING.md) · [Docs](README.md) · [README](../README.md)
