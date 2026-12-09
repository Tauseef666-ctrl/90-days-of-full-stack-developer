import curriculum from "../data/curriculum.json";

export const SITE = {
  name: "90 Days of Full Stack",
  wordmark: "FS90",
  tagline: "From your first HTML tag to a deployed, tested full-stack product.",
  description:
    "A complete, project-based 90-day full-stack curriculum: TypeScript, React 19, Next.js 16, Node, PostgreSQL, testing, security, Docker, CI/CD, and interview prep.",
  repo: "https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer",
  author: "Tauseef Khan",
  year: 2026,
  siteUrl: "https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer",
};

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a site path with the GitHub Pages base path. */
export function href(path: string): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  const isRoute = normalised !== "/" && !normalised.endsWith("/") && !/\.[a-z0-9]+$/i.test(normalised);
  const withSlash = isRoute ? `${normalised}/` : normalised;
  return `${BASE}${withSlash}`.replace(/\/{2,}/g, "/") || "/";
}

/** Remove the base path so nav highlighting works in dev and production. */
export function currentPath(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) {
    return pathname.slice(BASE.length) || "/";
  }
  return pathname;
}

export const NAV = [
  { label: "Curriculum", path: "/curriculum" },
  { label: "Projects", path: "/projects" },
  { label: "Cheatsheets", path: "/cheatsheets" },
  { label: "Interview", path: "/interview" },
  { label: "Resources", path: "/resources" },
  { label: "Roadmap", path: "/roadmap" },
  { label: "Progress", path: "/progress" },
];

export type SectionKey =
  | "projects"
  | "cheatsheets"
  | "interview"
  | "resources"
  | "docs"
  | "templates";

export const SECTION_META: Record<
  SectionKey,
  { label: string; index: string; title: string; description: string; guide: string }
> = {
  projects: {
    label: "Projects",
    index: "01",
    title: "Build the proof.",
    description:
      "Three projects, built in public, deployed, and documented. Not tutorials you follow — briefs you satisfy with your own decisions, bugs, and README.",
    guide: "Read the brief, build the thing, then score yourself with the rubric before you call it done.",
  },
  cheatsheets: {
    label: "Cheatsheets",
    index: "02",
    title: "Reference, not tutorial.",
    description:
      "Fast, accurate lookup tables for every tool in the plan. Keep one open in a second window while you build, then close it and type the code yourself.",
    guide: "Each sheet assumes you have seen the concept once and need the exact command, prop, clause, or config key.",
  },
  interview: {
    label: "Interview prep",
    index: "03",
    title: "Explain it under pressure.",
    description:
      "A question bank and a six-week plan for junior full-stack interviews, aligned with the stack you build across the 90 days.",
    guide: "Every technical prompt has a concise answer and every behavioral prompt has guidance. Practice out loud, not by reading.",
  },
  resources: {
    label: "Resources",
    index: "04",
    title: "The good stuff, curated.",
    description:
      "The best free courses, videos, books, practice sites, tools, and newsletters — checked against the version of the stack used in this plan.",
    guide: "Free first. Paid resources are marked and optional. One primary resource at a time, then build.",
  },
  docs: {
    label: "Guides",
    index: "05",
    title: "How to study without burning out.",
    description:
      "How to run the daily loop, get unstuck without wasting an evening, use AI honestly, and keep going when the plan gets hard.",
    guide: "Read these once at the start, then return on the days when motivation or clarity is the bottleneck.",
  },
  templates: {
    label: "Templates",
    index: "06",
    title: "Make the habit concrete.",
    description:
      "Copy-ready daily notes, weekly reviews, and project READMEs. The blank page is the enemy of consistency; the structure is the point.",
    guide: "Copy a template into your own notes folder on Day 1. Keep the prompts, change the format to fit how you think.",
  },
};

export const FEATURED_PROJECTS = [
  {
    slug: "01-portfolio",
    index: "01",
    name: "Personal portfolio",
    when: "Weeks 1–3 · revisited Day 89",
    blurb:
      "A fast, accessible personal site that proves you understand the platform before you reach for a framework.",
    tags: ["HTML", "CSS", "Accessibility", "Deploy"],
  },
  {
    slug: "02-taskflow",
    index: "02",
    name: "TaskFlow",
    when: "Weeks 4–12 · evolves each phase",
    blurb:
      "One product built four times: vanilla JS, React + TypeScript, Express + PostgreSQL, then Next.js + auth + payments.",
    tags: ["React", "Node", "PostgreSQL", "Stripe", "CI/CD"],
  },
  {
    slug: "03-capstone",
    index: "03",
    name: "Capstone",
    when: "Week 13 · six days",
    blurb:
      "Your own small product, scoped hard, built independently, tested, deployed, and presented like real work.",
    tags: ["Scope", "Auth", "Testing", "Ship"],
  },
];

export const STACK = [
  {
    group: "Language & UI",
    items: [
      ["TypeScript", "7.0"],
      ["React", "19.3"],
      ["Next.js", "16.5"],
      ["Tailwind CSS", "4.3"],
    ],
  },
  {
    group: "Server & data",
    items: [
      ["Node.js", "26 LTS"],
      ["Express", "5.3"],
      ["PostgreSQL", "18"],
      ["Prisma", "7.10"],
    ],
  },
  {
    group: "Auth & product",
    items: [
      ["Better Auth", "1.7"],
      ["Zod", "4.6"],
      ["Stripe", "API"],
      ["Resend", "API"],
    ],
  },
  {
    group: "Quality & ship",
    items: [
      ["Vitest", "5.1"],
      ["Playwright", "1.65"],
      ["Docker", "29"],
      ["GitHub Actions", "CI"],
    ],
  },
];

export const LOOP = [
  {
    n: "01",
    title: "Learn",
    time: "45–60 min",
    text: "One primary resource. Read or watch with a question in mind, and take sparse notes.",
  },
  {
    n: "02",
    title: "Build",
    time: "60–90 min",
    text: "Type every example. Break it, fix it, and add one piece of the weekly project.",
  },
  {
    n: "03",
    title: "Note",
    time: "10–15 min",
    text: "Explain what you built and what surprised you. If you cannot explain it, you do not know it yet.",
  },
  {
    n: "04",
    title: "Review",
    time: "10–15 min",
    text: "Answer the self-check, commit, tick the progress box, and decide what tomorrow looks like.",
  },
];

export const RULES = [
  "Build more than you watch. 25% input, 75% output.",
  "One primary resource at a time. Finish it, then build.",
  "Ship on the seventh day, even if it is ugly.",
  "Struggle for 20–30 minutes before asking.",
  "Never commit code you cannot explain.",
  "Missing a day is fine. Quitting is the only failure.",
];

export const REPO_MAP = [
  { label: "Days", count: curriculum.stats.days, path: "/curriculum", note: "One page per day" },
  { label: "Weeks", count: curriculum.stats.weeks, path: "/curriculum", note: "Outcomes + checklist" },
  { label: "Projects", count: curriculum.stats.projects, path: "/projects", note: "Briefs + rubric" },
  {
    label: "Cheatsheets",
    count: curriculum.stats.cheatsheets,
    path: "/cheatsheets",
    note: "Commands + patterns",
  },
  {
    label: "Interview",
    count: curriculum.stats.interviewFiles,
    path: "/interview",
    note: "135 prompts",
  },
  {
    label: "Resources",
    count: curriculum.stats.resources,
    path: "/resources",
    note: "Free-first library",
  },
  { label: "Guides", count: curriculum.stats.docs ?? 5, path: "/docs", note: "Study method" },
  { label: "Templates", count: curriculum.stats.templates ?? 3, path: "/templates", note: "Copy-ready" },
];

export const pad = (n: number): string => String(n).padStart(2, "0");
export const dayPath = (d: number): string => `/days/day-${pad(d)}`;
export const weekPath = (w: number): string => `/weeks/week-${pad(w)}`;

export function phaseClass(phase: string): string {
  return `phase-${phase.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
}

export function sectionPath(section: string): string {
  return `/${section}`;
}

export { curriculum };
