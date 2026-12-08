# Project 1 — Personal Portfolio

> **Built during Weeks 1–3. Revisited on Day 89.** This is the project that proves you understand the web platform before you reach for a framework.

## The brief

Build a fast, accessible, responsive personal site that introduces you, shows your work, and makes it easy to contact you. It should look intentional — not like a bootstrap template — and it should work without JavaScript.

**Audience:** a hiring manager or recruiter skimming on a phone for 45 seconds, and an engineer who opens DevTools.

## Requirements

### Content

- [ ] A clear one-line positioning statement: who you are and what you do.
- [ ] An about section written in plain language (no "passionate ninja").
- [ ] At least 3 project cards, each linking to a live demo and a repo.
- [ ] A contact method that works: mailto, a form endpoint, or a clear social link.
- [ ] A resume link (PDF) or a "Download CV" button.
- [ ] A footer with the current year and social links.

### HTML

- [ ] Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- [ ] One `h1`, a logical heading hierarchy, no skipped levels.
- [ ] Every image has appropriate `alt` text (or `alt=""` if decorative).
- [ ] Links have descriptive text — no "click here".
- [ ] The page is usable with JavaScript disabled.

### CSS

- [ ] Mobile-first layout that works at 320 px, 768 px, and 1440 px.
- [ ] A consistent spacing scale and type scale (design tokens in custom properties).
- [ ] At least one Flexbox layout and one Grid layout.
- [ ] Dark mode via `prefers-color-scheme` and a manual toggle (optional enhancement).
- [ ] No horizontal scroll at any common viewport.
- [ ] A visible `:focus-visible` style on every interactive element.

### Accessibility

- [ ] Keyboard-only navigation works end to end.
- [ ] Color contrast meets WCAG AA (4.5:1 for body text).
- [ ] `prefers-reduced-motion` is respected if you use animation.
- [ ] Tested with at least one screen reader (VoiceOver, NVDA, or Orca).
- [ ] Lighthouse Accessibility score of 100 (or documented exceptions).

### Performance

- [ ] Lighthouse Performance ≥ 95 on mobile.
- [ ] Images are compressed, sized, and lazy-loaded below the fold.
- [ ] Fonts are limited to two families and loaded efficiently (`font-display: swap`).
- [ ] No layout shift from images or fonts (explicit dimensions / size-adjust).

### Deployment

- [ ] Deployed to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
- [ ] Custom domain (optional, but a nice touch).
- [ ] HTTPS works; no mixed content.
- [ ] The repo has a README with a screenshot and the live URL.

## Milestones

| Day | Milestone | Done when |
|---:|---|---|
| 3 | Semantic skeleton | The page has real content and correct landmarks |
| 6 | Accessible v1 | Keyboard and screen reader pass; contrast fixed |
| 7 | Deployed v1 | A public URL exists, even if ugly |
| 12 | Responsive layout | Works at 320/768/1440 with no horizontal scroll |
| 14 | Landing page | Hero, projects, about, contact all responsive |
| 18 | Design tokens | Colors, spacing, and type scale are variables |
| 20 | Performance pass | Lighthouse mobile ≥ 95 |
| 21 | Portfolio v1 | Deployed, documented, and reviewed |
| 89 | Portfolio v2 | Updated with TaskFlow and the capstone |

## Stretch goals

- A blog with three real posts (use Astro, Eleventy, or Next.js).
- View Transitions between pages.
- A working contact form using a serverless function and Resend.
- An OG image generated per page.
- A `/uses` page listing your tools.
- A print stylesheet for the resume.

Do not start stretch goals until the core requirements are met.

## What "done" looks like

- A recruiter can understand who you are in 10 seconds.
- A keyboard user can navigate every link and control.
- Lighthouse mobile: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100.
- The README has a screenshot, the live URL, and three decisions you made.
- You can explain why the layout is built the way it is, without saying "the tutorial did it".

## Common mistakes

1. **Starting with a framework.** Weeks 1–3 are deliberately framework-free. Learn the platform first.
2. **Too much animation.** Motion should support hierarchy, not replace it.
3. **Generic copy.** "I build things for the web" says nothing. Be specific.
4. **Broken project links.** Test every link in incognito.
5. **No mobile check.** Most recruiters will open it on a phone.
6. **Committing the design file but not the source.** Commit the code, the tokens, and the README.

## Resources

- [MDN — Structuring content](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)
- [web.dev — Learn CSS](https://web.dev/learn/css)
- [web.dev — Learn Accessibility](https://web.dev/learn/accessibility)
- [A11y Project checklist](https://www.a11yproject.com/checklist/)
- [Frontend Mentor](https://www.frontendmentor.io/) for design references
- [Refactoring UI](https://www.refactoringui.com/) (paid, optional)
- [Squoosh](https://squoosh.app/) for image compression

---

**Back to:** [Projects](README.md) · [Rubric](rubric.md) · [Week 1](../weeks/week-01.md)
