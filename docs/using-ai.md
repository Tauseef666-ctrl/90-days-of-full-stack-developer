# 🤖 Using AI in This Course

> **Short version:** use AI to understand, practice, and review. Do not use it to skip the reps. Never commit code you cannot explain.

This page is the course-specific policy. For the full guide, examples, and prompt patterns, read [`resources/ai-coding.md`](../resources/ai-coding.md).

## The rules

1. **First attempt is yours.** Attempt every exercise without AI before asking for help. Even a bad attempt teaches you where the gap is.
2. **Tutor mode, not autopilot.** Ask for explanations, questions, and reviews — not complete solutions.
3. **Verify against the docs.** AI is often wrong about current versions and APIs. Check the official source.
4. **Review every line.** If you accept a suggestion, read it, understand it, and test it.
5. **Never commit secrets.** AI tools can suggest hard-coded keys. Do not.
6. **Disclose in your notes.** Write "used AI to explain X" in your daily note. Honesty is a professional skill.
7. **No AI in interviews.** You need to be able to reason without it. Practice that.

## What is allowed, by phase

| Phase | Allowed | Not allowed |
|---|---|---|
| Weeks 1–3 (HTML/CSS/Git) | Explain an error; review your HTML; quiz you | Generating whole pages or layouts |
| Weeks 4–5 (JavaScript) | Explain a concept; suggest test cases; debug after 20 min | Writing the exercise solution |
| Weeks 6–7 (TS/React) | Explain type errors; review components; suggest tests | Generating the feature or the whole component |
| Weeks 8–9 (backend/SQL) | Explain a query plan; review schema; debug | Writing the API or schema for you |
| Week 10 (Next.js) | Explain an API; review a Server Action; debug | Building the MVP for you |
| Week 11 (testing/security) | Generate edge cases; review for vulnerabilities | Replacing your own security review |
| Week 12 (Docker/CI) | Explain a Dockerfile; review a workflow | Generating a deployment you cannot debug |
| Week 13 (capstone) | Review architecture; quiz you; polish copy | Building the capstone |

The pattern: **AI may accelerate understanding and review at any phase, but it may not replace the core build of the phase.**

## Three prompts to keep handy

### Debugging tutor

```text
I am learning. Here is the error and the minimal code.
Explain what the error means, list the three most likely causes,
and tell me what to inspect to confirm each one.
Do not give me the fixed code until I ask.
```

### Code reviewer

```text
Review this code as a senior engineer.
Prioritize correctness, security, accessibility, and error handling.
For each issue: why it matters and a concrete fix.
Do not rewrite the whole file. Do not comment on formatting.
```

### Quiz master

```text
Quiz me on <topic> at beginner level.
Ask one question at a time and wait for my answer.
After each answer, tell me what I got right, what I missed,
and give me one follow-up question.
```

## The "explain it back" test

After any AI-assisted session, close the chat and explain the concept out loud in 60 seconds. If you cannot, you did not learn it — you watched a machine learn it.

## A note on AI-generated projects

Recruiters and interviewers can usually tell. More importantly, **you** will struggle in the interview when asked why you chose a particular approach. A small project you built and can defend beats an impressive project you cannot explain.

## Reporting AI errors

If an AI tool gives you advice that contradicts the official docs, note it in your daily note:

```markdown
**AI correction:** The assistant said to use `middleware.ts` for auth redirects
in Next.js 16. The docs say `proxy.ts` replaced it, and that the proxy is for
optimistic redirects — authorization must happen where data is read.
```

This habit will make you a better engineer than any prompt.

---

**Back to:** [Docs](README.md) · [AI coding guide](../resources/ai-coding.md) · [Study method](study-method.md)
