/**
 * Generate the static brand assets: favicon, app icons, and the OG card.
 * Run with `npm run assets`. Outputs are committed to public/.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.resolve(__dirname, "../public");
const REPO_ROOT = path.resolve(__dirname, "../..");
fs.mkdirSync(PUBLIC, { recursive: true });

const PAPER = "#f4efe4";
const INK = "#17130c";
const ACCENT = "#bd3818";
const MUTED = "#817868";
const LINE = "#d9d1bf";

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${INK}"/>
  <text x="30" y="45" font-family="DejaVu Serif, Georgia, serif" font-size="36" font-weight="700" fill="${PAPER}" text-anchor="middle">90</text>
  <rect x="48" y="48" width="11" height="11" fill="${ACCENT}"/>
</svg>`;

fs.writeFileSync(path.join(PUBLIC, "favicon.svg"), favicon);

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="${LINE}" stroke-width="1" opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="0" y="0" width="1200" height="8" fill="${ACCENT}"/>

  <rect x="72" y="62" width="52" height="52" fill="${INK}"/>
  <text x="98" y="100" font-family="DejaVu Serif, Georgia, serif" font-size="30" font-weight="700" fill="${PAPER}" text-anchor="middle">90</text>
  <rect x="116" y="106" width="8" height="8" fill="${ACCENT}"/>

  <text x="142" y="82" font-family="DejaVu Sans Mono, monospace" font-size="15" letter-spacing="4" fill="${INK}">90 DAYS OF FULL STACK</text>
  <text x="142" y="104" font-family="DejaVu Sans Mono, monospace" font-size="12" letter-spacing="3" fill="${MUTED}">A COMPLETE, PROJECT-BASED CURRICULUM</text>
  <text x="1128" y="82" font-family="DejaVu Sans Mono, monospace" font-size="13" letter-spacing="3" fill="${MUTED}" text-anchor="end">DEC 2026</text>
  <text x="1128" y="104" font-family="DejaVu Sans Mono, monospace" font-size="12" letter-spacing="2" fill="${MUTED}" text-anchor="end">FREE-FIRST · MIT</text>

  <text x="72" y="264" font-family="DejaVu Serif, Georgia, serif" font-size="82" fill="${INK}">From your first HTML tag</text>
  <text x="72" y="352" font-family="DejaVu Serif, Georgia, serif" font-size="82" fill="${INK}">to a deployed</text>
  <text x="72" y="440" font-family="DejaVu Serif, Georgia, serif" font-size="82" font-style="italic" fill="${ACCENT}">full-stack product.</text>

  <line x1="72" y1="492" x2="1128" y2="492" stroke="${LINE}" stroke-width="1"/>
  <text x="72" y="536" font-family="DejaVu Sans Mono, monospace" font-size="16" letter-spacing="1" fill="${INK}">90 LESSONS · 13 WEEKS · 3 PROJECTS · 200–270 HOURS</text>
  <text x="72" y="566" font-family="DejaVu Sans Mono, monospace" font-size="14" letter-spacing="1" fill="${MUTED}">TYPESCRIPT · REACT 19 · NEXT.JS 16 · NODE · POSTGRESQL</text>
  <text x="1128" y="552" font-family="DejaVu Sans Mono, monospace" font-size="14" letter-spacing="1" fill="${MUTED}" text-anchor="end">ONE DAY. ONE COMMIT.</text>

  <rect x="0" y="602" width="1200" height="28" fill="${INK}"/>
  <text x="1128" y="621" font-family="DejaVu Sans Mono, monospace" font-size="11" letter-spacing="2" fill="${PAPER}" text-anchor="end">TAUSEEF666-CTRL.GITHUB.IO/90-DAYS-OF-FULL-STACK-DEVELOPER</text>
</svg>`;

const socialPreview = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  <defs>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="${LINE}" stroke-width="1" opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="1280" height="640" fill="${PAPER}"/>
  <rect width="1280" height="640" fill="url(#grid)"/>
  <rect x="0" y="0" width="1280" height="8" fill="${ACCENT}"/>

  <rect x="76" y="60" width="52" height="52" fill="${INK}"/>
  <text x="102" y="98" font-family="DejaVu Serif, Georgia, serif" font-size="30" font-weight="700" fill="${PAPER}" text-anchor="middle">90</text>
  <rect x="120" y="104" width="8" height="8" fill="${ACCENT}"/>

  <text x="148" y="80" font-family="DejaVu Sans Mono, monospace" font-size="15" letter-spacing="4" fill="${INK}">90 DAYS OF FULL STACK</text>
  <text x="148" y="102" font-family="DejaVu Sans Mono, monospace" font-size="12" letter-spacing="3" fill="${MUTED}">A COMPLETE, PROJECT-BASED CURRICULUM</text>
  <text x="1204" y="80" font-family="DejaVu Sans Mono, monospace" font-size="13" letter-spacing="3" fill="${MUTED}" text-anchor="end">DEC 2026</text>
  <text x="1204" y="102" font-family="DejaVu Sans Mono, monospace" font-size="12" letter-spacing="2" fill="${MUTED}" text-anchor="end">FREE-FIRST · MIT</text>

  <text x="76" y="268" font-family="DejaVu Serif, Georgia, serif" font-size="82" fill="${INK}">From your first HTML tag</text>
  <text x="76" y="356" font-family="DejaVu Serif, Georgia, serif" font-size="82" fill="${INK}">to a deployed</text>
  <text x="76" y="444" font-family="DejaVu Serif, Georgia, serif" font-size="82" font-style="italic" fill="${ACCENT}">full-stack product.</text>

  <line x1="76" y1="498" x2="1204" y2="498" stroke="${LINE}" stroke-width="1"/>
  <text x="76" y="544" font-family="DejaVu Sans Mono, monospace" font-size="16" letter-spacing="1" fill="${INK}">90 LESSONS · 13 WEEKS · 3 PROJECTS · 200–270 HOURS</text>
  <text x="76" y="576" font-family="DejaVu Sans Mono, monospace" font-size="14" letter-spacing="1" fill="${MUTED}">TYPESCRIPT · REACT 19 · NEXT.JS 16 · NODE · POSTGRESQL</text>
  <text x="1204" y="558" font-family="DejaVu Sans Mono, monospace" font-size="14" letter-spacing="1" fill="${MUTED}" text-anchor="end">ONE DAY. ONE COMMIT.</text>

  <rect x="0" y="612" width="1280" height="28" fill="${INK}"/>
  <text x="1204" y="631" font-family="DejaVu Sans Mono, monospace" font-size="11" letter-spacing="2" fill="${PAPER}" text-anchor="end">TAUSEEF666-CTRL.GITHUB.IO/90-DAYS-OF-FULL-STACK-DEVELOPER</text>
</svg>`;

const sizes = [
  ["favicon-32.png", 32],
  ["favicon-192.png", 192],
  ["favicon-512.png", 512],
  ["apple-touch-icon.png", 180],
];

for (const [name, size] of sizes) {
  await sharp(Buffer.from(favicon)).resize(size, size).png().toFile(path.join(PUBLIC, name));
}

await sharp(Buffer.from(og)).png().toFile(path.join(PUBLIC, "og.png"));

fs.mkdirSync(path.join(REPO_ROOT, ".github"), { recursive: true });
await sharp(Buffer.from(socialPreview)).png().toFile(path.join(REPO_ROOT, ".github/social-preview.png"));

const manifest = {
  name: "90 Days of Full Stack",
  short_name: "FS90",
  description:
    "A complete, project-based 90-day full-stack curriculum: TypeScript, React 19, Next.js 16, Node, PostgreSQL, testing, security, Docker, CI/CD, and interview prep.",
  start_url: "/90-days-of-full-stack-developer/",
  scope: "/90-days-of-full-stack-developer/",
  display: "standalone",
  background_color: PAPER,
  theme_color: PAPER,
  icons: [
    { src: "favicon-192.png", sizes: "192x192", type: "image/png" },
    { src: "favicon-512.png", sizes: "512x512", type: "image/png" },
  ],
};

fs.writeFileSync(path.join(PUBLIC, "site.webmanifest"), `${JSON.stringify(manifest, null, 2)}\n`);

console.log("Generated favicon.svg, PNG icons, site.webmanifest, og.png, and .github/social-preview.png");
