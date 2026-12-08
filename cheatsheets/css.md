# CSS Cheatsheet

Layout, cascade, and modern CSS patterns — plus the Tailwind 4.3 setup this course uses.

## Cascade and specificity

1. **Origin & importance** — browser < user < author < author `!important` < user `!important`.
2. **Layers** — later layers beat earlier layers regardless of specificity.
3. **Specificity** — the winner among the same origin and layer.
4. **Source order** — last declaration wins on a tie.

| Selector | Specificity (id, class, type) |
|---|---|
| `*`, `:where(...)` | 0,0,0 |
| `li`, `h1` | 0,0,1 |
| `.card`, `[type="text"]`, `:hover` | 0,1,0 |
| `#app` | 1,0,0 |
| `:is(.a, #b)` | highest argument wins |
| inline `style` | beats author styles |
| `!important` | beats normal declarations |

```css
@layer reset, base, components, utilities;   /* order = precedence */
@layer components { .btn { padding: .5rem 1rem; } }
```

Unlayered styles beat every layer. Use layers to stop specificity wars, not to add more of them.

## Box model and custom properties

```css
*, *::before, *::after { box-sizing: border-box; }

:root { --brand-500: oklch(0.62 0.19 259); --space-2: 0.5rem; }
.card  { inline-size: 24rem; padding: var(--space-2); margin-block: 1rem; }
```

Without `border-box`, every padding change resizes your layout. Margins collapse between adjacent blocks; use `gap` in Flex/Grid instead.

## Flexbox vs Grid

| Use Flexbox when | Use Grid when |
|---|---|
| One axis matters (a row of buttons) | Two axes matter (page or card grid) |
| Content determines size | Layout determines size |
| Toolbars, nav bars, centering | Dashboards, galleries, forms |
| `flex: 1` distributes leftover space | `fr` units and explicit tracks |

```css
.center { display: grid; place-items: center; min-block-size: 100dvh; }
.nav    { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }

/* Responsive cards with no media query */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
  gap: 1rem;
}

.shell { display: grid; grid-template-columns: 16rem 1fr; gap: 1.5rem; }
@media (max-width: 48rem) { .shell { grid-template-columns: 1fr; } }
```

## Positioning and stacking

| `position` | Behaviour |
|---|---|
| `static` | default; `top/left` ignored |
| `relative` | offset from itself, keeps its space |
| `absolute` | removed from flow; nearest positioned ancestor |
| `fixed` | positioned against the viewport |
| `sticky` | relative until a threshold, then fixed in its scroll container |

`z-index` applies only to positioned elements (or flex/grid children) and is scoped to a **stacking context**. `transform`, `filter`, `opacity < 1`, and `isolation: isolate` create one.

## Responsive and container queries

```css
/* Mobile-first: base styles, then min-width enhancements */
.grid { display: grid; gap: 1rem; }
@media (min-width: 48rem) { .grid { grid-template-columns: 1fr 1fr; } }
@media (min-width: 64rem) { .grid { grid-template-columns: repeat(3, 1fr); } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }

/* Components respond to their container, not the viewport */
.card-wrap { container-type: inline-size; container-name: card; }
@container card (min-width: 30rem) { .card { grid-template-columns: 8rem 1fr; } }

h1 { font-size: clamp(2rem, 1.25rem + 3vw, 4rem); }  /* fluid type */
.hero { min-block-size: 100dvh; }                     /* mobile chrome aware */
```

Use `dvh`/`svh` instead of `vh` for full-screen sections, and `clamp()` instead of a ladder of font-size media queries.

## Selectors and motion

```css
.card:has(img) { padding-block-start: 0; }        /* parent based on children */
:where(ul, ol) { padding-inline-start: 1.25rem; } /* zero specificity */

.fade-in { animation: fade-in 200ms ease-out both; }
@keyframes fade-in { from { opacity: 0; translate: 0 4px; } }
.button { transition: background-color 150ms ease, scale 150ms ease; }
```

Animate `transform`, `translate`, `scale`, `opacity`, and `filter` — they skip layout and paint. Animating `width`, `height`, `top`, or `margin` triggers layout every frame.

## Tailwind CSS 4.3 (CSS-first)

Tailwind 4 removed the required JS config. Theme tokens live in CSS:

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --color-brand-50:  oklch(0.97 0.02 259);
  --color-brand-500: oklch(0.62 0.19 259);
  --color-brand-900: oklch(0.32 0.12 259);
  --radius-card: 0.875rem;
}
```

```html
<button class="bg-brand-500 hover:bg-brand-900 text-white rounded-card px-4">
  Create task
</button>
```

| Directive | Purpose |
|---|---|
| `@theme { … }` | tokens → CSS variables + utilities |
| `@source "../src";` | add paths outside automatic detection |
| `@custom-variant dark (&:where(.dark, .dark *));` | class-based dark mode |

Prefer utilities in markup and `@theme` tokens over a growing pile of `@apply`. Check the docs for your installed version before copying a v3 tutorial.

## Common mistakes

- **`height: 100%` with no parent height.** The percentage resolves against `auto`, so nothing happens. Use `min-block-size: 100dvh`.
- **Fighting specificity with `!important`.** It escalates and leaks. Fix the selector, use `@layer` or `:where()`.
- **`z-index` doing nothing.** It needs a positioned element or flex/grid child and is trapped in the nearest stacking context.
- **Animating layout properties.** `width`, `height`, and `top` cause layout thrash; animate `transform` and `opacity`.
- **`100vh` on mobile.** Browser chrome overlaps the section; use `100dvh`.
- **Removing focus outlines.** Keyboard users lose their place. Replace with `:focus-visible` styling.

## Interview one-liners

- **How is specificity calculated?** → Three buckets (IDs, classes/pseudo-classes, elements) compared left to right; inline styles and `!important` sit outside.
- **Flexbox vs Grid?** → Flex is one-dimensional and content-driven; Grid is two-dimensional and layout-driven.
- **What makes `position: sticky` work?** → A threshold, a scrollable ancestor, and no `overflow: hidden` on it.
- **Why prefer `transform` animations?** → They can run on the compositor without triggering layout or paint.
- **What does `:has()` enable?** → Styling a parent based on its descendants or siblings.
- **What are cascade layers for?** → Explicit precedence between groups of styles, so resets and utilities win without `!important`.

## Docs

- [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) · [Tailwind CSS](https://tailwindcss.com/docs)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
