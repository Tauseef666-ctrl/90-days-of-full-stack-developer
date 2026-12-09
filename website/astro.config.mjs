import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves this repository at /90-days-of-full-stack-developer.
// For a custom domain, run the build with SITE_BASE="" and update `site`.
const base = process.env.SITE_BASE ?? "/90-days-of-full-stack-developer";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://tauseef666-ctrl.github.io",
  base,
  trailingSlash: "ignore",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: "vitesse-dark",
      wrap: true,
    },
  },
});
