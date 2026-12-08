---
day: 8
week: 2
phase: "Foundations"
title: "Forms part 1: inputs and labels"
estimated_time: "2–3 h"
---

# Day 8 — Forms part 1: inputs and labels

> **Today's outcome:** An accessible contact form with correct input types, labels, and native validation.

[Week 2 overview](../weeks/week-02.md) · [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md)

## Why this matters

Forms are how users get data into your app. A form without labels is inaccessible; a form without validation is a bug factory.

## Learn (45–60 min)

- [MDN — Web forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)
- [web.dev — Learn Forms](https://web.dev/learn/forms)

> Pick one primary resource. Use the other as a reference, not as a second course. Take sparse notes; do not highlight.

## Build (60–90 min)

1. Create `contact.html` with a form containing name, email, subject, and message fields.
2. Associate every input with a `label` using `for` and `id`. Do not use the placeholder as a label.
3. Use the right `type` (`email`, `tel`, `text`) and `autocomplete` values (`name`, `email`).
4. Add `required`, `minlength`, and `maxlength` where they make sense.
5. Submit the form and observe native browser validation. Note which messages you cannot style.

## Deliverable

A labeled, typed, natively validated contact form.

## Self-check

Answer these without looking. If you miss two or more, revisit the resource before moving on.

1. How does a `label` connect to an `input`?
2. Why is `type="email"` better than `type="text"` for email?
3. What is the difference between client-side and server-side validation?

## Common pitfalls

- Placeholders disappear as soon as the user types and are not announced reliably. Always use a visible label.
- Skipping the build because the reading felt productive. Reading is not the deliverable.
- Not committing your work and writing the daily note before you stop.

## Stretch (optional)

Add a `datalist` suggestion to the subject field and test it with the keyboard.

## Journal prompt

> Explain today's concept to a friend in two sentences. Where did you have to hand-wave?

---

**Navigation:** [← Day 7](day-07.md) · [Week 2](../weeks/week-02.md) · [Day 9 →](day-09.md)

**Back to:** [Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)
