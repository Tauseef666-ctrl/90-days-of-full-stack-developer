# Git Cheatsheet

Version control commands for branching, committing, and undoing work without losing it.

## Setup

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase true     # linear history on pull
git init                                 # or: git clone <url>
git remote add origin <url>
```

## The daily loop

```bash
git status -sb                  # branch + short status
git diff                        # unstaged changes
git diff --staged               # exactly what the next commit contains
git add -p src/tasks.ts         # stage hunk by hunk
git commit -m "feat(tasks): add status filter"
git push -u origin HEAD         # first push of a new branch
git pull --rebase
```

| Task | Command |
|---|---|
| Stage everything, including deletions | `git add -A` |
| Unstage one file, keep edits | `git restore --staged path` |
| Discard unstaged edits | `git restore path` |
| Compact history graph | `git log --oneline --graph --decorate -n 20` |
| One file's history | `git log --oneline -- path/to/file` |
| Who last touched lines 20–40 | `git blame -L 20,40 file` |

## Branches

```bash
git switch -c feat/task-filters     # create + switch
git switch main
git branch -d feat/task-filters     # delete if merged
git branch -D feat/task-filters     # force delete (unmerged work!)
git branch -vv                      # branches + upstreams
git push origin --delete feat/old
```

| Merge | Rebase |
|---|---|
| Preserves history with a merge commit | Replays commits on a new base |
| Safe on shared branches | Only for branches nobody else pulled |
| `git merge --no-ff feat/x` | `git rebase main` |
| Conflicts resolved once | Conflicts may repeat per commit |

## Undo — pick the right tool

| Goal | Command | Effect |
|---|---|---|
| Fix the last message | `git commit --amend` | Rewrites the commit; never amend pushed history |
| Add a forgotten file | `git add f && git commit --amend --no-edit` | Rewrites the commit |
| Undo commit, keep changes staged | `git reset --soft HEAD~1` | Pointer moves, index intact |
| Undo commit, keep changes unstaged | `git reset HEAD~1` | Edits stay in the working tree |
| Discard commit **and** changes | `git reset --hard HEAD~1` | Destructive |
| Undo a pushed commit | `git revert <sha>` | Adds an inverse commit |
| Find a lost commit | `git reflog` | HEAD history, ~90 days |
| Recover after bad reset | `git switch -c rescue <sha>` | Branch at the old tip |

**Rule:** `reset` rewrites local history; `revert` adds to shared history. If it is pushed, revert.

## Conflicts

```bash
git status                     # lists conflicted files
# edit, remove <<<<<<< ======= >>>>>>> markers, keep the correct result
git add path/to/resolved-file
git merge --continue           # or: git rebase --continue
git merge --abort              # return to the pre-merge state
```

## Stash, tags, search

```bash
git stash push -m "wip: filters"   # park work
git stash list && git stash pop
git tag -a v1.0.0 -m "First release"
git push origin --tags

git log -S"validateTask" --oneline  # commits that touched a string
git bisect start && git bisect bad && git bisect good <sha>
git bisect run npm test             # finds the first bad commit
git bisect reset
git worktree add ../hotfix main     # second checkout, same repo
```

## Commit messages

```text
<type>(<scope>): <imperative summary>

<why the change was needed>
```

`feat` · `fix` · `refactor` · `test` · `docs` · `chore` · `build` · `ci` · `perf`. One logical change per commit; explain the why, not the diff.

## Ignoring files

```bash
printf 'node_modules/\n.env\n.next/\ndist/\n' >> .gitignore
git rm -r --cached .        # untrack already-committed files
git add .gitignore && git commit -m "chore: ignore build output and env files"
```

## Common mistakes

- **Committing secrets.** `.env` files and API keys get scraped within minutes. Ignore `.env*` except `.env.example` before the first commit.
- **Blind `git add .`.** Review with `git status`; stray `node_modules`, `.next`, and debug files bloat the repo permanently.
- **Force-pushing shared branches.** Use `--force-with-lease`, and only on branches you own.
- **`git reset --hard` as a first resort.** It destroys uncommitted work, which reflog cannot recover.
- **Amending pushed commits.** Teammates already have the old commit; the next pull duplicates history.
- **Mixing refactor and feature.** Reviewers cannot separate behaviour changes from noise.
- **Deleting one side to resolve a conflict.** Read both versions and run the tests before `git add`.

## Interview one-liners

- **Merge vs rebase?** → Merge preserves both histories with a merge commit; rebase replays commits onto a new base for linear history and new SHAs.
- **`reset` vs `revert`?** → `reset` moves the branch pointer and rewrites local history; `revert` creates a new commit that undoes a previous one.
- **What is detached HEAD?** → HEAD points at a commit, not a branch; new commits are unreachable unless you branch or use reflog.
- **`fetch` vs `pull`?** → `fetch` downloads refs without touching your branch; `pull` is fetch plus merge or rebase.
- **How do you undo a pushed commit?** → `git revert <sha>` then push. Never rewrite a shared branch.
- **What does a commit store?** → A snapshot of the tree plus parent, author, and message metadata — not a diff.

## Docs

- [git-scm.com/docs](https://git-scm.com/docs) · [Pro Git](https://git-scm.com/book/en/v2)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
