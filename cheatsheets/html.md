# HTML Cheatsheet

The structural layer: document skeleton, semantic elements, forms, media, and the accessibility rules that matter in review.

## Document skeleton

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>TaskFlow — Task management for small teams</title>
    <meta name="description" content="Plan, assign, and ship work in one place." />
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header>…</header>
    <main id="main">…</main>
    <footer>…</footer>
  </body>
</html>
```

`lang` drives screen-reader pronunciation and translation. `viewport` is required for mobile layout. One `<main>` per page.

## Semantic structure

| Element | Use for | Notes |
|---|---|---|
| `<header>` | intro for page or section | not restricted to the top |
| `<nav>` | major link groups | label multiples: `aria-label="Primary"` |
| `<main>` | the page's unique content | once per page |
| `<article>` | self-contained item | should make sense syndicated |
| `<section>` | themed group with a heading | needs an accessible name |
| `<aside>` | tangential content | sidebars, callouts |
| `<footer>` | closing info | |
| `<figure>` + `<figcaption>` | image/code + caption | |
| `<time datetime="2026-12-08">` | dates | machine-readable |
| `<details>` / `<summary>` | native disclosure | no JS needed |
| `<dialog>` | modal/non-modal | open with `showModal()` |

A `<div>` is correct for layout wrappers with no semantics. "Div soup" means using one where a landmark or heading belongs.

## Text, links, images

```html
<h1>Page title</h1>            <!-- one per page; do not skip levels -->
<p><strong>Important</strong> and <em>emphasised</em> ·
   <code>npm run dev</code> · <kbd>Ctrl</kbd> + <kbd>K</kbd></p>

<a href="/tasks">All tasks</a>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">External</a>
<a href="report.pdf" download>Download report</a>
```

Link text must make sense out of context: "Read the guide" beats "click here". Links navigate; buttons act.

```html
<img
  src="hero-800.avif"
  srcset="hero-400.avif 400w, hero-800.avif 800w, hero-1600.avif 1600w"
  sizes="(min-width: 768px) 50vw, 100vw"
  width="1600" height="900"
  alt="A kanban board with three columns of tasks"
  loading="lazy" decoding="async"
/>
```

| Attribute | Rule |
|---|---|
| `alt` | describe purpose; decorative → `alt=""`; never omit |
| `width` / `height` | always set — prevents layout shift |
| `loading="lazy"` | below-the-fold only; never the LCP hero |
| `fetchpriority="high"` | the one hero/LCP image |
| `srcset` + `sizes` | right resolution; `w` descriptors need `sizes` |

## Forms
```html
<form action="/tasks" method="post">
  <fieldset>
    <legend>New task</legend>

    <label for="title">Title</label>
    <input id="title" name="title" type="text" required maxlength="120"
           aria-describedby="title-hint" />
    <p id="title-hint">Short and specific.</p>

    <label for="email">Assignee email</label>
    <input id="email" name="email" type="email" autocomplete="email" required />

    <label for="priority">Priority</label>
    <select id="priority" name="priority">
      <option value="low">Low</option>
      <option value="high" selected>High</option>
    </select>

    <label><input type="checkbox" name="notify" /> Notify me</label>
    <button type="submit">Create task</button>
    <button type="button">Cancel</button>
  </fieldset>
</form>
```

| Need | Input |
|---|---|
| Email / URL / phone | `type="email"` · `type="url"` · `type="tel"` |
| Number with limits | `type="number" min="1" max="10" step="1"` |
| Date / time | `type="date"` · `type="datetime-local"` · `type="time"` |
| Secret | `type="password" autocomplete="current-password"` |

Validation attributes: `required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`, `accept`. They are UX, **not** security — validate again on the server.

Every control needs a `name` or it is not submitted. `<button>` defaults to `type="submit"`; set `type="button"` for anything else inside a form.

## Accessibility pass

- Every input has a `<label for>` or is wrapped by its label. Placeholders are not labels.
- Use `<button>` and `<a>` — not clickable `<div>`s. Never remove focus outlines without a `:focus-visible` replacement.
- Do not nest interactive elements (`<button>` inside `<a>`).
- `aria-*` only when native HTML cannot express it; wrong ARIA is worse than none.
- Heading order reflects structure, not size. Style with CSS.
- Provide a skip link, visible focus, and 4.5:1 text contrast (3:1 for large text).
- `<dialog>.showModal()` traps focus natively; return focus to the trigger on close.

## Social metadata

```html
<meta property="og:title" content="TaskFlow" />
<meta property="og:description" content="Plan, assign, and ship work." />
<meta property="og:image" content="https://taskflow.example/og.png" />
<meta property="og:type" content="website" />
```

OG images: 1200×630, absolute URL, under ~1 MB.

## Common mistakes

- **`<div>` soup.** Missing landmarks and headings makes the page unnavigable for screen readers and hurts SEO.
- **Placeholder as label.** It disappears on input and fails contrast. Use a persistent `<label>`.
- **Meaningless alt text.** `alt="image"` adds noise; describe purpose or use `alt=""` for decorative images.
- **Clickable `div`s and `href="#"`.** Not keyboard-operable and announced as nothing. Use `<button>` / `<a>`.
- **Headings chosen by size.** `h4` after `h1` breaks the outline. Use a class instead.
- **Missing `name` on inputs.** The field looks fine and arrives empty at the server.
- **`autocomplete="off"` on auth fields.** It blocks password managers. Use `username`, `current-password`, `new-password`.

## Interview one-liners

- **Why semantic HTML?** → Accessibility (landmarks, roles), SEO, readable code, and free browser behaviour like keyboard support in `<button>`.
- **Block vs inline?** → Block starts a new line and fills width (`div`, `p`); inline flows with text (`span`, `a`). `inline-block` sits in flow but accepts width/height.
- **`<section>` vs `<div>`?** → A section is a themed grouping that should have a heading; a div is a styling container with no meaning.
- **Two ways to associate a label?** → `for="id"` matching the input's `id`, or wrapping the input inside `<label>`.
- **When is `alt=""` correct?** → When the image is decorative and surrounding text already conveys the meaning.
- **`defer` vs `async`?** → Both download in parallel; `defer` preserves order and runs after parsing, `async` runs as soon as it arrives.

## Docs

- [MDN HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) · [W3C validator](https://validator.w3.org/)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
