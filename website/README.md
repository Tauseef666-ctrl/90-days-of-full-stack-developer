# Website

The public site for **90 Days of Full Stack**, built with Astro and deployed to GitHub Pages.

**Live:** https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer/

## The rule

The Markdown in the repository root is the **single source of truth**. The site does not keep a second copy of the curriculum. `scripts/sync-content.mjs` reads `days/`, `weeks/`, `projects/`, `cheatsheets/`, `interview/`, `resources/`, `docs/`, `templates/`, and the root pages, then:

- normalises frontmatter for Astro content collections,
- rewrites every relative repository link to a site route,
- strips duplicated page chrome (the first H1, the old outcome callout, and the old footer navigation),
- writes `src/data/curriculum.json` for the navigation, progress tracker, and stats.

Generated files (`src/content/`, `src/data/`) are gitignored. Change the curriculum in the root Markdown, not here.

## Commands

```bash
npm install          # once
npm run dev          # sync content + Astro dev server
npm run build        # sync + static build + Pagefind index
npm run preview      # preview the production build
npm run check        # Astro/TypeScript diagnostics
npm run check:links  # crawl dist/ and validate every internal link
npm run assets       # regenerate favicon/OG/manifest images + .github/social-preview.png
```

## Structure

```text
website/
├── astro.config.mjs        site URL, base path, sitemap, Tailwind
├── scripts/
│   ├── sync-content.mjs    root Markdown → content collections + curriculum.json
│   ├── generate-assets.mjs favicon, app icons, OG image, manifest
│   └── check-links.mjs     internal link crawler for dist/
└── src/
    ├── components/         header, footer, sidebar, TOC, head
    ├── content.config.ts   collection schemas
    ├── layouts/            base and docs shells
    ├── lib/                site metadata, navigation, content helpers
    ├── pages/              landing, curriculum, days, weeks, libraries, progress, search
    ├── scripts/app.ts      theme, menus, progress, TOC, copy buttons
    └── styles/global.css   design tokens + the full visual system
```

## GitHub Pages

`.github/workflows/deploy-site.yml` builds the site, checks its internal links, and deploys `website/dist` on every push to `main` that touches the curriculum or the site.

The repository is served from a project path, so `astro.config.mjs` sets:

```js
base: "/90-days-of-full-stack-developer"
```

For a custom domain or a user site, build with `SITE_URL` and `SITE_BASE` set:

```bash
SITE_URL="https://example.com" SITE_BASE="" npm run build
```

Update `siteUrl` in `src/lib/site.ts` and the manifest in `scripts/generate-assets.mjs` when the domain changes.

### Stuck deployment

If the live site returns 404 while the workflow is green, check the deployment status for the deployed commit:

```bash
gh api repos/<owner>/<repo>/pages/deployments/<commit-sha>
```

A non-terminal status such as `purging_cdn` for more than a few minutes means GitHub's Pages CDN is wedged. Cancel it and push a new commit (or run the workflow again):

```bash
gh api -X POST repos/<owner>/<repo>/pages/deployments/<commit-sha>/cancel
```

### Social preview

GitHub has no API for the repository social preview image, so this is a manual one-time step: open **Settings → General → Social preview → Edit** and upload [`.github/social-preview.png`](../.github/social-preview.png) (1280×640). Regenerate it with `npm run assets`.

## Progress tracking

Day completion is stored in `localStorage` under `fs90:progress:v1`. It is per-browser and never leaves the device. There is no account, backend, or analytics on the site.
