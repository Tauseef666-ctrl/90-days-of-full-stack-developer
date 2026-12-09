import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const origin = (site?.toString() ?? "https://tauseef666-ctrl.github.io").replace(/\/$/, "");
  const body = `User-agent: *
Allow: /

Sitemap: ${origin}${base}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
