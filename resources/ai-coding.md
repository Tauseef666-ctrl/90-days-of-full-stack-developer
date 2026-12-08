# 🤖 AI Coding — Use It as a Tutor, Not a Crutch

> **The rule is simple: never commit code you cannot explain.** AI is excellent at explaining, generating tests, reviewing diffs, and unblocking you. It is also excellent at producing plausible, insecure, subtly broken code that you will spend three hours debugging.

## The three modes of AI use

| Mode | Good | Bad |
|---|---|---|
| **Tutor** ✅ | "Explain why this `useEffect` runs twice." "Quiz me on closures." "What does this error mean?" | "Write my whole project." |
| **Pair** ✅ | "Review this function for edge cases." "Suggest tests for this component." "Rename these variables for clarity." | Accepting a 200-line diff you did not read. |
| **Autopilot** ❌ | Nothing you are trying to learn. | Generating a feature, pasting it in, and moving on. |

If you are in the first six weeks of learning, **stay in Tutor mode**. You need reps with the language and the browser, not a code vending machine.

---

## What AI is genuinely good at

- **Explaining errors.** Paste the full error and the surrounding code; ask for the likely causes, not just the fix.
- **Explaining code you found.** "Explain this line by line, and tell me what would break if I removed the `useMemo`."
- **Generating practice.** "Give me 10 exercises on array `reduce`, increasing in difficulty. Do not give me the answers yet."
- **Quizzing you.** "Ask me one question at a time about the React Rules of Hooks. Wait for my answer before correcting me."
- **Writing tests.** It is good at enumerating edge cases; you still need to verify the tests assert the right behavior.
- **Reviewing your diff.** "What would a senior reviewer flag here? Focus on accessibility, error handling, and security."
- **Boilerplate you already understand.** Config files, repetitive type definitions, migration scaffolding.
- **Translating concepts.** "Explain database indexes using an analogy, then show the SQL."

## What AI is bad at

- **Knowing your intent.** It will confidently solve a slightly different problem.
- **Current library APIs.** It may mix versions (React 18 patterns in a React 19 app, Pages Router in an App Router project, Tailwind 3 config in a Tailwind 4 project).
- **Security.** It can generate SQL injection, missing authorization checks, exposed secrets, and unsafe HTML.
- **Accessibility.** It often produces div soup with no labels, focus management, or keyboard support.
- **Architecture.** It optimizes for the local snippet, not your system's boundaries.
- **Being wrong out loud.** It rarely says "I am guessing" unless you force it to.
- **Your learning.** If it writes the code, you did not practice.

---

## Prompt patterns that actually help

### 1. The Socratic tutor

```text
You are a patient senior developer tutoring a beginner.
Do not give me the answer.
Ask me one question at a time to help me find the bug myself.
Start by asking what I have already tried.
```

### 2. The explain-the-error prompt

```text
I am learning. Here is the error and the relevant code.
1. Explain what the error means in plain English.
2. List the three most likely causes, ranked.
3. Tell me what to inspect to confirm each one.
4. Do not give me the fixed code until I ask.
```

### 3. The code review prompt

```text
Review this diff as a senior engineer.
Prioritize: correctness, security, accessibility, error handling, naming.
For each issue: file, line, why it matters, and a concrete fix.
Do not rewrite the whole file. Do not comment on formatting; the linter handles that.
```

### 4. The test-design prompt

```text
Here is a function and its intended behavior.
List the edge cases I should test, including empty, null, boundary, and error cases.
Then write Vitest tests for the five most important cases.
Explain why each test matters; do not test implementation details.
```

### 5. The version-check prompt

```text
I am using <framework> <version> in December 2026.
Before answering, list the APIs you are unsure about and tell me to check the official docs.
Then answer using only APIs that exist in this version.
```

### 6. The quiz-me prompt

```text
Quiz me on the JavaScript event loop.
Ask one question at a time. Wait for my answer.
After each answer: tell me what I got right, what I missed, and one follow-up.
Do not move on until I answer correctly.
```

### 7. The rubber-duck prompt

```text
I will explain my bug to you. Do not solve it.
Ask clarifying questions and point out assumptions I have not verified.
```

---

## The AI review checklist

Before you commit anything AI-assisted:

- [ ] I can explain every line to another person.
- [ ] I checked the API against the official docs for **my** version.
- [ ] Inputs are validated at the boundary.
- [ ] Authorization is checked on the server, not just hidden in the UI.
- [ ] No secrets, keys, or tokens are in the code.
- [ ] Errors are handled; nothing is swallowed silently.
- [ ] The accessibility basics are present: labels, focus, keyboard, semantics.
- [ ] Tests exist and I have seen them fail for the right reason.
- [ ] I ran the code, not just read it.
- [ ] The diff is small enough that I actually reviewed it.

If you cannot tick every box, do not commit. Delete it and try again smaller.

---

## Academic honesty and job reality

- **In a course:** follow the course's AI policy. If it says no AI, do not use it.
- **In an interview:** you will not have an AI agent. You need to be able to write and reason without one.
- **At work:** using AI is normal and often expected. The difference is that a professional reviews, tests, and takes responsibility for the output.
- **In your portfolio:** if you cannot explain a project without the AI, do not put it on your resume. Interviewers will ask.

## A healthy weekly AI budget

| Activity | AI allowed? | Why |
|---|---|---|
| Reading docs and taking notes | Yes, to clarify | It is a tutor |
| Writing the day's exercise | **No, first attempt** | You need the reps |
| Debugging after 20 minutes stuck | Yes, as a Socratic tutor | Unblock without outsourcing |
| Writing tests | Yes, then review | Good at edge cases |
| Reviewing your diff | Yes | A second pair of eyes |
| Building the weekly project | Only for boilerplate you understand | The project is the proof |
| Writing your resume bullet | Yes, then edit heavily | It will sound generic otherwise |

---

## Red flags

- You feel fast but cannot explain the code.
- You paste errors without reading them.
- You accept a diff larger than 50 lines without reviewing it.
- You ask "build my app" instead of "explain this concept".
- You have stopped reading documentation.
- Your commits say "ai changes" and nothing else.
- You cannot reproduce the feature from scratch a week later.

**Recovery:** close the AI, open a blank file, and rebuild the smallest version of the feature from memory. Then compare. That gap is what you actually need to learn.

---

## Tools (December 2026)

See [`tools.md`](tools.md) for the current list. The tool matters far less than the habits above. A careful developer with a free chatbot beats a careless developer with five agents.

**Back to:** [Resources](README.md) · [Tools](tools.md) · [Using AI in this course](../docs/using-ai.md)
