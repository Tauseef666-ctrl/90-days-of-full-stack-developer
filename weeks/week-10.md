---
week: 10
phase: "Full stack"
theme: "Full-stack Next.js & product features"
days: "64–70"
deliverable: "Full-stack SaaS MVP"
---

# Week 10 — Full-stack Next.js & product features

> **Goal:** Turn TaskFlow into a deployed SaaS MVP with authentication, server rendering, and payments.

**Days:** 64–70 · **Phase:** Full stack · **Deliverable:** Full-stack SaaS MVP

[Curriculum](../CURRICULUM.md) · [Progress](../PROGRESS.md) · [Resources](../LEARN.md)

## What you will be able to do

- Build App Router layouts, pages, and metadata.
- Choose Server Components versus Client Components deliberately.
- Fetch and stream on the server, and revalidate after mutations.
- Implement auth with Better Auth and enforce authorization at the data layer.
- Accept a Stripe test payment and enforce the plan on the server.

## The week at a glance

| Day | Topic | Outcome |
|---:|---|---|
| [64](../days/day-64.md) | Next.js 16 App Router foundations | A Next.js app with layouts, pages, links, images, fonts, metadata, and error boundaries. |
| [65](../days/day-65.md) | Server Components, streaming, and caching | A dashboard that fetches on the server, streams with Suspense, and revalidates correctly. |
| [66](../days/day-66.md) | Route handlers and Server Actions | Mutations that run on the server with validation, revalidation, and progressive enhancement. |
| [67](../days/day-67.md) | Authentication with Better Auth | Signup, login, logout, sessions, protected routes, and server-side authorization. |
| [68](../days/day-68.md) | Product features: dashboard, search, and optimistic UI | A TaskFlow dashboard with stats, CRUD, URL-driven search, pagination, and optimistic updates. |
| [69](../days/day-69.md) | Payments with Stripe | A test-mode checkout, a verified webhook, and a server-enforced plan limit. |
| [70](../days/day-70.md) | Project day: deploy the SaaS MVP | TaskFlow live on a public URL with auth, a database, and a working test payment. |

## Weekly deliverable

**Full-stack SaaS MVP.** By the end of Day 70, this must exist, be deployed, and have a README. A local project does not count.

## Resources

- [Next.js Learn](https://nextjs.org/learn)
- [Next.js App Router docs](https://nextjs.org/docs/app)
- [Better Auth docs](https://www.better-auth.com/docs)
- [Stripe docs](https://docs.stripe.com/)
- [Vercel deployments](https://vercel.com/docs/deployments/overview)

> Read the primary resource for the day, then close it and build. Use the rest only when you are stuck.

## Review questions

Answer these out loud on the project day. If you cannot, revisit the relevant day before moving on.

1. What can a Server Component do that a Client Component cannot?
2. Why is `proxy.ts` not sufficient for authorization?
3. Why must a Stripe webhook verify its signature?
4. What does `revalidatePath` invalidate, and what does it not?

## Checklist

- [ ] A new user can sign up, create a project, and add a task.
- [ ] Authorization is checked on the server for every mutation.
- [ ] The checkout upgrades the account in test mode.
- [ ] The free-plan limit is enforced server-side.
- [ ] The MVP is deployed with migrations and seeded demo data.

## If you fall behind

Do not compress two weeks into one. Move the calendar, keep the sequence, and repeat the project day if you need momentum. A 100-day finish beats a 30-day quit.

---

**Navigation:** [← Week 9](week-09.md) · [Curriculum](../CURRICULUM.md) · [Week 11 →](week-11.md)

**Back to:** [README](../README.md) · [Progress](../PROGRESS.md)
