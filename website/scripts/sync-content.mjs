/**
 * Sync the repository's Markdown into the Astro content collections.
 *
 * The root Markdown files are the single source of truth. This script:
 *   1. normalises frontmatter for the site,
 *   2. rewrites every relative link to the matching site route,
 *   3. strips duplicated page chrome (H1, outcome callouts, old footers),
 *   4. writes curriculum data used by navigation, search and progress.
 *
 * Generated content lives in src/content and is gitignored.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE = path.resolve(__dirname, "..");
const ROOT = path.resolve(WEBSITE, "..");
const CONTENT = path.join(WEBSITE, "src/content");
const DATA = path.join(WEBSITE, "src/data");
const PUBLIC = path.join(WEBSITE, "public");

const BASE = (process.env.SITE_BASE ?? "/90-days-of-full-stack-developer").replace(/\/$/, "");
const REPO = "https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer";

const SECTIONS = {
  projects: {
    title: "Projects",
    order: ["01-portfolio", "02-taskflow", "03-capstone", "rubric"],
  },
  cheatsheets: {
    title: "Cheatsheets",
    order: [
      "git",
      "html",
      "css",
      "javascript",
      "typescript",
      "react",
      "nextjs",
      "node-express",
      "http",
      "sql",
      "testing",
      "docker",
      "security",
      "terminal",
    ],
  },
  interview: {
    title: "Interview prep",
    order: [
      "javascript",
      "react",
      "backend",
      "sql",
      "behavioral",
      "system-design",
      "study-plan",
    ],
  },
  resources: {
    title: "Resources",
    order: [
      "courses",
      "youtube",
      "books",
      "practice",
      "tools",
      "newsletters",
      "ai-coding",
      "glossary",
    ],
  },
  docs: {
    title: "Guides",
    order: ["study-method", "getting-help", "using-ai", "faq"],
  },
  templates: {
    title: "Templates",
    order: ["daily-note", "weekly-review", "project-readme"],
  },
};

const PAGES = [
  { file: "ROADMAP.md", slug: "roadmap", order: 1, fallbackTitle: "Roadmap" },
  { file: "LEARN.md", slug: "learn", order: 2, fallbackTitle: "Resource library" },
  { file: "CONTRIBUTING.md", slug: "contributing", order: 3, fallbackTitle: "Contributing" },
  {
    file: "CODE_OF_CONDUCT.md",
    slug: "code-of-conduct",
    order: 4,
    fallbackTitle: "Code of conduct",
  },
  { file: "LICENSE", slug: "license", order: 5, fallbackTitle: "License" },
];

const read = (rel) =>
  fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/\r\n/g, "\n");
const listMarkdown = (dir) =>
  fs
    .readdirSync(path.join(ROOT, dir))
    .filter((f) => f.endsWith(".md"))
    .sort();

function ensureEmpty(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function clean(text) {
  return String(text ?? "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|__/g, "")
    .replace(/`/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanTitle(text) {
  return String(text ?? "")
    .replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, "")
    .trim();
}

function truncate(text, max = 180) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function extractH1(body) {
  const match = body.match(/^#\s+(.+?)\s*$/m);
  return match ? cleanTitle(match[1]) : "";
}

function labeledQuote(body, label) {
  const re = new RegExp(`^>\\s*\\*\\*${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:\\*\\*\\s*(.+)$`, "m");
  const match = body.match(re);
  return match ? clean(match[1]) : "";
}

function stripFirstH1(body) {
  return body.replace(/^\s*#\s+[^\n]+\n+/, "").trimStart();
}

/** Pull the lead blockquote or paragraph out of the body. */
function extractIntro(body) {
  const withoutH1 = stripFirstH1(body);
  const lines = withoutH1.split("\n");
  let i = 0;
  while (i < lines.length && !lines[i].trim()) i++;

  if (i < lines.length && lines[i].trimStart().startsWith(">")) {
    const start = i;
    const quote = [];
    while (i < lines.length && lines[i].trimStart().startsWith(">")) {
      quote.push(lines[i].replace(/^\s*>\s?/, ""));
      i++;
    }
    const description = clean(quote.join(" "));
    const rest = [...lines.slice(0, start), ...lines.slice(i)].join("\n").trimStart();
    return { description, body: rest };
  }

  if (i < lines.length && lines[i].trim() && !/^[#|<*\-!\d]/.test(lines[i].trim())) {
    const start = i;
    const para = [];
    while (i < lines.length && lines[i].trim()) {
      para.push(lines[i]);
      i++;
    }
    const description = clean(para.join(" "));
    const rest = [...lines.slice(0, start), ...lines.slice(i)].join("\n").trimStart();
    return { description, body: rest };
  }

  return { description: "", body: withoutH1 };
}

function stripTrailingChrome(body) {
  const marker = "\n---\n\n**Navigation:**";
  const index = body.lastIndexOf(marker);
  return index === -1 ? body : body.slice(0, index);
}

function estimateMinutes(body) {
  const words = clean(body).split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
}

function yamlFrontmatter(data) {
  return `---\n${Object.entries(data)
    .map(([key, value]) =>
      typeof value === "number" ? `${key}: ${value}` : `${key}: ${JSON.stringify(value)}`,
    )
    .join("\n")}\n---\n\n`;
}

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

const SITE_EXCLUDE = new Set(["docs/GOOD_FIRST_ISSUES.md"]);

const routeMap = new Map();
routeMap.set("README.md", "/");
routeMap.set("ROADMAP.md", "/roadmap");
routeMap.set("CURRICULUM.md", "/curriculum");
routeMap.set("PROGRESS.md", "/progress");
routeMap.set("LEARN.md", "/learn");
routeMap.set("CONTRIBUTING.md", "/contributing");
routeMap.set("CODE_OF_CONDUCT.md", "/code-of-conduct");
routeMap.set("LICENSE", "/license");
routeMap.set("days", "/curriculum");
routeMap.set("weeks", "/curriculum");

const dayFiles = listMarkdown("days");
const weekFiles = listMarkdown("weeks");

for (const file of dayFiles) routeMap.set(`days/${file}`, `/days/${file.replace(/\.md$/, "")}`);
for (const file of weekFiles) routeMap.set(`weeks/${file}`, `/weeks/${file.replace(/\.md$/, "")}`);

for (const section of Object.keys(SECTIONS)) {
  routeMap.set(section, `/${section}`);
  routeMap.set(`${section}/README.md`, `/${section}`);
  for (const file of listMarkdown(section)) {
    if (file === "README.md" || SITE_EXCLUDE.has(`${section}/${file}`)) continue;
    routeMap.set(`${section}/${file}`, `/${section}/${file.replace(/\.md$/, "")}`);
  }
}

function siteHref(route, hash = "") {
  const suffix = hash ? `#${hash}` : "";
  if (route === "/") return `${BASE}/`.replace(/\/{2,}/g, "/") + suffix;
  const normalised = route.endsWith("/") ? route : `${route}/`;
  return `${BASE}${normalised}`.replace(/\/{2,}/g, "/") + suffix;
}

function rewriteTarget(rawTarget, sourceRel) {
  const trimmed = rawTarget.trim();
  if (!trimmed) return rawTarget;
  if (/^(https?:|mailto:|tel:|data:|#|\/\/)/i.test(trimmed)) return rawTarget;

  const match = trimmed.match(/^(\S+)(\s+["'(].*)?$/s);
  const target = match ? match[1] : trimmed;
  const suffix = match && match[2] ? match[2] : "";

  const hashIndex = target.indexOf("#");
  const pathPart = hashIndex === -1 ? target : target.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : target.slice(hashIndex + 1);
  if (!pathPart) return rawTarget;

  let decoded = pathPart;
  try {
    decoded = decodeURIComponent(pathPart);
  } catch {
    /* keep the original */
  }

  const absolute = decoded.startsWith("/")
    ? path.join(ROOT, decoded)
    : path.resolve(ROOT, path.dirname(sourceRel), decoded);

  let rel = path.relative(ROOT, absolute).split(path.sep).join("/");
  if (rel.startsWith("../") || rel === "..") return rawTarget;

  if (fs.existsSync(absolute) && fs.statSync(absolute).isDirectory()) {
    const readme = path.join(absolute, "README.md");
    if (fs.existsSync(readme)) {
      rel = path.relative(ROOT, readme).split(path.sep).join("/");
    } else {
      return `${REPO}/tree/main/${rel}${hash ? `#${hash}` : ""}`;
    }
  }

  const route = routeMap.get(rel);
  if (route) return siteHref(route, hash) + suffix;

  if (fs.existsSync(absolute)) {
    const ext = path.extname(rel).toLowerCase();
    if ([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg"].includes(ext)) {
      const dest = path.join(PUBLIC, "content-assets", rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(absolute, dest);
      return `${BASE}/content-assets/${rel}${hash ? `#${hash}` : ""}${suffix}`;
    }
    if (ext === ".md" || rel === "LICENSE") {
      return `${REPO}/blob/main/${rel}${hash ? `#${hash}` : ""}`;
    }
  }

  return rawTarget;
}

function rewriteLine(line, sourceRel) {
  let output = "";
  let cursor = 0;

  while (cursor < line.length) {
    const marker = line.indexOf("](", cursor);
    if (marker === -1) {
      output += line.slice(cursor);
      break;
    }

    output += line.slice(cursor, marker + 2);
    let i = marker + 2;
    let depth = 0;
    let raw = "";

    while (i < line.length) {
      const char = line[i];
      if (char === "(") depth++;
      if (char === ")") {
        if (depth === 0) break;
        depth--;
      }
      raw += char;
      i++;
    }

    if (i >= line.length) {
      output += raw;
      break;
    }

    output += rewriteTarget(raw, sourceRel);
    output += ")";
    cursor = i + 1;
  }

  return output;
}

function rewriteLinks(body, sourceRel) {
  let fenced = false;
  return body
    .split("\n")
    .map((line) => {
      const trimmed = line.trimStart();
      if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
        fenced = !fenced;
        return line;
      }
      return fenced ? line : rewriteLine(line, sourceRel);
    })
    .join("\n");
}

// ---------------------------------------------------------------------------
// Days & weeks
// ---------------------------------------------------------------------------

const weekMeta = new Map();
const weeks = [];

for (const file of weekFiles) {
  const raw = read(`weeks/${file}`);
  const parsed = matter(raw);
  const n = Number(parsed.data.week);
  const goal = labeledQuote(parsed.content, "Goal");
  const theme = cleanTitle(parsed.data.theme || extractH1(parsed.content));
  const phase = parsed.data.phase || "Foundations";
  const deliverable = parsed.data.deliverable || "";
  const daysLabel = parsed.data.days || "";

  weekMeta.set(n, { theme, phase, deliverable, daysLabel, goal });

  let body = parsed.content;
  body = stripFirstH1(body);
  body = body.replace(/^>\s*\*\*Goal:\*\*[^\n]*\n+/m, "");
  body = body.replace(/^\*\*Days:\*\*[^\n]*\n+/m, "");
  body = body.replace(/^\[Curriculum\][^\n]*\n+/m, "");
  body = stripTrailingChrome(body);
  body = rewriteLinks(body, `weeks/${file}`);

  weeks.push({
    n,
    slug: file.replace(/\.md$/, ""),
    file,
    title: theme,
    description: goal,
    goal,
    phase,
    days: daysLabel,
    deliverable,
    order: n,
    body: body.trim(),
    readingMinutes: estimateMinutes(body),
  });
}

weeks.sort((a, b) => a.n - b.n);

const days = [];

for (const file of dayFiles) {
  const raw = read(`days/${file}`);
  const parsed = matter(raw);
  const d = Number(parsed.data.day);
  const w = Number(parsed.data.week);
  const week = weekMeta.get(w);
  const title = cleanTitle(parsed.data.title || extractH1(parsed.content));
  const outcome = labeledQuote(parsed.content, "Today's outcome");
  const phase = parsed.data.phase || week?.phase || "Foundations";
  const minutes = parsed.data.estimated_time || "2–3 h";

  let body = parsed.content;
  body = stripFirstH1(body);
  body = body.replace(/^>\s*\*\*Today's outcome:\*\*[^\n]*\n+/m, "");
  body = body.replace(/^\[Week \d+ overview\][^\n]*\n+/m, "");
  body = stripTrailingChrome(body);
  body = rewriteLinks(body, `days/${file}`);

  days.push({
    d,
    w,
    slug: file.replace(/\.md$/, ""),
    file,
    title,
    description: outcome,
    outcome,
    phase,
    minutes,
    weekTheme: week?.theme || `Week ${w}`,
    weekDeliverable: week?.deliverable || "",
    order: d,
    body: body.trim(),
    readingMinutes: estimateMinutes(body),
  });
}

days.sort((a, b) => a.d - b.d);

// ---------------------------------------------------------------------------
// Library sections
// ---------------------------------------------------------------------------

const sectionData = {};

for (const [section, config] of Object.entries(SECTIONS)) {
  const items = [];

  const readme = read(`${section}/README.md`);
  const readmeParsed = matter(readme);
  const indexIntro = extractIntro(readmeParsed.content);
  const indexTitle =
    cleanTitle(readmeParsed.data.title || extractH1(readmeParsed.content)) || config.title;
  const indexDescription = clean(readmeParsed.data.description || indexIntro.description);

  items.push({
    id: "index",
    slug: "index",
    file: `${section}/README.md`,
    title: indexTitle,
    description: indexDescription,
    order: 0,
    body: rewriteLinks(indexIntro.body, `${section}/README.md`).trim(),
    readingMinutes: estimateMinutes(indexIntro.body),
  });

  for (const file of listMarkdown(section)) {
    if (file === "README.md" || SITE_EXCLUDE.has(`${section}/${file}`)) continue;
    const slug = file.replace(/\.md$/, "");
    const raw = read(`${section}/${file}`);
    const parsed = matter(raw);
    const intro = extractIntro(parsed.content);
    const title =
      cleanTitle(parsed.data.title || extractH1(parsed.content)) || slug.replace(/-/g, " ");
    const description = clean(
      parsed.data.description || intro.description || `${title} — part of the ${config.title} library.`,
    );
    const orderIndex = config.order.indexOf(slug);
    const order = orderIndex === -1 ? 100 + items.length : orderIndex + 1;

    items.push({
      id: slug,
      slug,
      file: `${section}/${file}`,
      title,
      description: truncate(description, 220),
      order,
      body: rewriteLinks(intro.body, `${section}/${file}`).trim(),
      readingMinutes: estimateMinutes(intro.body),
    });
  }

  items.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  sectionData[section] = { title: config.title, items };
}

// ---------------------------------------------------------------------------
// Root pages
// ---------------------------------------------------------------------------

const pages = [];

for (const page of PAGES) {
  const raw = read(page.file);
  if (page.slug === "license") {
    pages.push({
      slug: page.slug,
      file: page.file,
      title: page.fallbackTitle,
      description: "The MIT license that covers this repository and its curriculum.",
      order: page.order,
      body: `\`\`\`text\n${raw.trim()}\n\`\`\``,
      readingMinutes: 2,
    });
    continue;
  }

  const parsed = matter(raw);
  const intro = extractIntro(parsed.content);
  pages.push({
    slug: page.slug,
    file: page.file,
    title: cleanTitle(extractH1(parsed.content)) || page.fallbackTitle,
    description: clean(parsed.data.description || intro.description || page.fallbackTitle),
    order: page.order,
    body: rewriteLinks(intro.body, page.file).trim(),
    readingMinutes: estimateMinutes(intro.body),
  });
}

// ---------------------------------------------------------------------------
// Write content
// ---------------------------------------------------------------------------

ensureEmpty(CONTENT);
fs.mkdirSync(DATA, { recursive: true });

function writeEntry(collection, slug, frontmatter, body) {
  const dir = path.join(CONTENT, collection);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${slug}.md`), yamlFrontmatter(frontmatter) + body + "\n");
}

const dayEntries = days.map((day) => {
  writeEntry(
    "days",
    day.slug,
    {
      title: day.title,
      description: day.description,
      day: day.d,
      week: day.w,
      phase: day.phase,
      minutes: day.minutes,
      outcome: day.outcome,
      weekTheme: day.weekTheme,
      order: day.order,
    },
    day.body,
  );
  return {
    d: day.d,
    w: day.w,
    slug: day.slug,
    title: day.title,
    outcome: day.outcome,
    phase: day.phase,
    minutes: day.minutes,
    readingMinutes: day.readingMinutes,
    file: day.file,
  };
});

const weekEntries = weeks.map((week) => {
  writeEntry(
    "weeks",
    week.slug,
    {
      title: week.title,
      description: week.description,
      week: week.n,
      phase: week.phase,
      days: week.days,
      deliverable: week.deliverable,
      goal: week.goal,
      order: week.order,
    },
    week.body,
  );
  return {
    n: week.n,
    slug: week.slug,
    title: week.title,
    description: week.description,
    goal: week.goal,
    phase: week.phase,
    days: week.days,
    deliverable: week.deliverable,
    readingMinutes: week.readingMinutes,
    file: week.file,
  };
});

for (const [section, data] of Object.entries(sectionData)) {
  for (const item of data.items) {
    writeEntry(
      section,
      item.slug,
      {
        title: item.title,
        description: item.description,
        section,
        order: item.order,
      },
      item.body,
    );
  }
}

for (const page of pages) {
  writeEntry(
    "pages",
    page.slug,
    {
      title: page.title,
      description: page.description,
      order: page.order,
    },
    page.body,
  );
}

// ---------------------------------------------------------------------------
// Curriculum data
// ---------------------------------------------------------------------------

function countMarkdown(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "website") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) count += countMarkdown(full);
    else if (entry.name.endsWith(".md")) count++;
  }
  return count;
}

const curriculum = {
  generatedAt: new Date().toISOString(),
  repoUrl: REPO,
  stats: {
    days: dayEntries.length,
    weeks: weekEntries.length,
    projects: sectionData.projects.items.filter(
      (item) => item.slug !== "rubric" && item.slug !== "index",
    ).length,
    cheatsheets: sectionData.cheatsheets.items.length - 1,
    interviewFiles: sectionData.interview.items.length - 1,
    resources: sectionData.resources.items.length - 1,
    docs: sectionData.docs.items.length - 1,
    templates: sectionData.templates.items.length - 1,
    markdownFiles: countMarkdown(ROOT),
    interviewPrompts: 135,
  },
  weeks: weekEntries.map((week) => ({
    ...week,
    daysList: dayEntries.filter((day) => day.w === week.n),
  })),
  days: dayEntries,
  sections: Object.fromEntries(
    Object.entries(sectionData).map(([section, data]) => [
      section,
      {
        title: data.title,
        items: data.items.filter((item) => item.slug !== "index").map((item) => ({
          slug: item.slug,
          title: item.title,
          description: item.description,
          readingMinutes: item.readingMinutes,
          file: item.file,
        })),
      },
    ]),
  ),
  pages: pages.map((page) => ({
    slug: page.slug,
    title: page.title,
    description: page.description,
    readingMinutes: page.readingMinutes,
  })),
};

fs.writeFileSync(path.join(DATA, "curriculum.json"), `${JSON.stringify(curriculum, null, 2)}\n`);

console.log(
  `Synced ${dayEntries.length} days, ${weekEntries.length} weeks, ` +
    `${Object.values(sectionData).reduce((total, section) => total + section.items.length, 0)} library pages, ` +
    `and ${pages.length} root pages.`,
);
