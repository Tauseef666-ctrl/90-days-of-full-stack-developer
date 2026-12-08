# 🆘 Getting Help Without Wasting Everyone's Time

> **Struggle first, but do not suffer for hours.** The rule: 20–30 minutes of genuine attempts, then ask a *specific* question. Not "it doesn't work".

## The 6-step debugging protocol

### 1. Read the error, out loud

Beginners skip this. Read every line, including the file and line number.

- What is the **exact** message?
- Which file and line?
- Is it a syntax error, a type error, a runtime error, or a logic error?
- What is the **first** error? Later errors are often consequences.

### 2. Reproduce it reliably

If it happens every time, great. If not, find the smallest sequence that triggers it.

- What did you do immediately before it broke?
- Does it happen in a fresh tab / fresh server / incognito window?
- Does it happen with the simplest possible input?

### 3. Isolate the problem

Comment out code, or rebuild the smallest version in a scratch file. The goal is to find the **one** thing that changes the behavior.

- Remove half the code. Does it still break?
- Replace the API call with hard-coded data. Does it still break?
- Does it fail in isolation, or only in the full app?

### 4. Form one hypothesis

Write it down as a sentence:

> "I think the request fails because the auth cookie is not being sent cross-origin."

Now design the **smallest test** that proves or disproves it. Check the Network tab. Log the cookie. Do not change five things at once.

### 5. Check the primary sources

In this order:

1. **The official docs** for your exact version.
2. **The error message** in a search engine, in quotes.
3. **The project's GitHub issues** (filter by open/closed and version).
4. **MDN** for web platform behavior.
5. **A trusted community** (framework Discord, Stack Overflow).

### 6. Write down the fix

In your daily note:

```markdown
**Bug:** Form submitted twice.
**Cause:** The submit handler called `preventDefault` after an `await`, so the
browser's default submit ran first.
**Fix:** Call `event.preventDefault()` synchronously at the top of the handler.
**Lesson:** Browser default behavior is synchronous; await yields control.
```

That note is worth more than the fix itself.

---

## How to ask a good question

A good question includes:

1. **What you are trying to do** (the goal, not just the step).
2. **What you expected** to happen.
3. **What actually happened**, including the full error text.
4. **The minimal code** that reproduces it (not your whole repo).
5. **What you already tried** and what happened.
6. **Your environment:** OS, Node version, package versions, browser.
7. **A link** to a reproduction (CodeSandbox, StackBlitz, GitHub repo) if possible.

### Bad question

> "My React app doesn't work, please help."

### Good question

> I am trying to submit a login form in Next.js 16 with a Server Action. I expect a redirect to `/dashboard`, but I get a 500 and this error:
>
> ```text
> Error: Functions cannot be passed directly to Client Components...
> ```
>
> The form is in `app/login/page.tsx` (Server Component) and calls `login(formData)` from `app/actions/auth.ts`. I already checked that the action is marked `"use server"`. I tried moving the form into a Client Component, but then I cannot use the action directly.
>
> Minimal repro: [StackBlitz link]. Node 26.14, Next 16.5.1.
>
> What is the correct pattern for passing a Server Action to a form?

Notice: goal, expectation, actual, code, attempts, environment, and a specific question.

---

## Where to ask

| Place | Best for | Etiquette |
|---|---|---|
| [MDN](https://developer.mozilla.org/) | Web platform facts | Read first; it is usually the answer |
| Official framework docs | API and version questions | Check the version selector |
| [Stack Overflow](https://stackoverflow.com/) | Specific, reproducible bugs | Search first; include a minimal repro |
| Framework Discords (React, Next.js, Prisma) | Fast, conversational help | Use the right channel; do not ping maintainers |
| GitHub Discussions/Issues | Library bugs and design questions | Search issues; include a repro |
| [r/learnprogramming](https://www.reddit.com/r/learnprogramming/) | Beginner questions | Be specific; ignore unkind answers |
| [Exercism mentoring](https://exercism.org/) | Code review on exercises | Ask about the concept, not just the answer |
| A senior developer you know | Career and architecture | Respect their time; batch questions |

**Do not ask in five places at once.** Ask in one, wait, then try another. Cross-posting without disclosure wastes volunteers' time.

---

## Asking AI for help

AI is fastest when you give it the same information a human would need:

```text
I am learning <topic>. My goal is <goal>.
I expected <expectation>. I got <actual behavior>.
Here is the minimal code: <code>.
Here is the exact error: <error>.
I already tried <attempts>.
Do not give me the full solution. Explain the likely cause, then ask me one
question that will help me confirm it.
```

Then verify the answer against the official docs. AI is often confidently wrong about versions.

See [`resources/ai-coding.md`](../resources/ai-coding.md) for the full policy.

---

## When to walk away

- You have been staring at the same line for 30 minutes with no new hypothesis.
- You are angry at the computer (it is not the computer).
- You are changing random things to see what sticks.
- It is 1 a.m. and the bug is not urgent.

Walk for 10 minutes, drink water, or sleep on it. A surprising number of bugs are solved by explaining them out loud to an empty room (rubber-duck debugging) or by a fresh start the next morning.

## The 20-minute rule

1. **0–5 min:** Read the error, reproduce, isolate.
2. **5–15 min:** Form a hypothesis, test it, check the docs.
3. **15–20 min:** Write the question you would ask, with the minimal repro.
4. **After 20 min:** Ask, or take a break, or work on something else for a while.

The act of writing the question often reveals the answer. That is not a waste of time; it is debugging.

---

**Back to:** [Docs](README.md) · [Study method](study-method.md) · [Using AI](using-ai.md) · [README](../README.md)
