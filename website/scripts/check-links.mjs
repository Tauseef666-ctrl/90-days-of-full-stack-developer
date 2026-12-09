/**
 * Validate every internal link and asset reference in the built site.
 * Run after `npm run build`: node scripts/check-links.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const BASE = (process.env.SITE_BASE ?? "/90-days-of-full-stack-developer").replace(/\/$/, "");
const ORIGIN = "https://example.test";

if (!fs.existsSync(DIST)) {
  console.error("dist/ not found. Run npm run build first.");
  process.exit(1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function pageUrl(file) {
  let rel = path.relative(DIST, file).split(path.sep).join("/");
  if (rel === "index.html") rel = "";
  else if (rel.endsWith("/index.html")) rel = rel.slice(0, -"index.html".length);
  else if (rel.endsWith(".html")) rel = rel.slice(0, -5);
  return `${BASE}/${rel}`.replace(/\/{2,}/g, "/");
}

function targetFile(pathname) {
  const decoded = decodeURIComponent(pathname);
  const rel = decoded.slice(BASE.length).replace(/^\/+/, "");
  const candidates = [];
  if (!rel) candidates.push(path.join(DIST, "index.html"));
  else {
    candidates.push(path.join(DIST, rel));
    candidates.push(path.join(DIST, rel, "index.html"));
    candidates.push(path.join(DIST, `${rel}.html`));
  }
  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
}

const pages = walk(DIST).filter((file) => file.endsWith(".html"));
const broken = [];
const anchors = [];
const external = new Map();
let checked = 0;

for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  const source = pageUrl(page);
  const references = [];

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    references.push(match[1]);
  }
  for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    for (const candidate of match[1].split(",")) {
      const url = candidate.trim().split(/\s+/)[0];
      if (url) references.push(url);
    }
  }

  for (const raw of references) {
    const value = raw.replace(/&amp;/g, "&");
    if (!value || /^(?:mailto:|tel:|data:|blob:|javascript:)/i.test(value)) continue;
    if (value.startsWith("//")) continue;

    let url;
    try {
      url = new URL(value, ORIGIN + source);
    } catch {
      broken.push({ source, href: value, reason: "invalid URL" });
      continue;
    }

    if (url.origin !== ORIGIN) {
      external.set(value, (external.get(value) ?? 0) + 1);
      continue;
    }

    if (!url.pathname.startsWith(`${BASE}/`) && url.pathname !== BASE) {
      broken.push({ source, href: value, reason: "outside the GitHub Pages base path" });
      continue;
    }

    const file = targetFile(url.pathname);
    checked += 1;

    if (!file) {
      broken.push({ source, href: value, reason: "missing target" });
      continue;
    }

    if (url.hash && file.endsWith(".html")) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (id) {
        const targetHtml = fs.readFileSync(file, "utf8");
        const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const pattern = new RegExp(`(?:id|name)="${escaped}"`);
        if (!pattern.test(targetHtml)) {
          anchors.push({ source, href: value, reason: `missing anchor #${id}` });
        }
      }
    }
  }
}

console.log(
  `Checked ${checked} internal references across ${pages.length} pages.`,
);
console.log(`External links skipped: ${external.size}.`);

if (broken.length) {
  console.error(`\n${broken.length} broken reference(s):`);
  for (const item of broken.slice(0, 80)) {
    console.error(`- ${item.source} → ${item.href} (${item.reason})`);
  }
  if (broken.length > 80) console.error(`…and ${broken.length - 80} more.`);
}

if (anchors.length) {
  console.error(`\n${anchors.length} missing anchor(s):`);
  for (const item of anchors.slice(0, 40)) {
    console.error(`- ${item.source} → ${item.href} (${item.reason})`);
  }
  if (anchors.length > 40) console.error(`…and ${anchors.length - 40} more.`);
}

if (broken.length || anchors.length) process.exit(1);
console.log("All internal links resolve.");
