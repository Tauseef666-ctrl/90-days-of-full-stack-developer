import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const days = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/days" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    day: z.number(),
    week: z.number(),
    phase: z.string(),
    minutes: z.string(),
    outcome: z.string(),
    weekTheme: z.string(),
    order: z.number(),
  }),
});

const weeks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/weeks" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    week: z.number(),
    phase: z.string(),
    days: z.string(),
    deliverable: z.string(),
    goal: z.string(),
    order: z.number(),
  }),
});

const librarySchema = z.object({
  title: z.string(),
  description: z.string(),
  section: z.string(),
  order: z.number(),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: librarySchema,
});

const cheatsheets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/cheatsheets" }),
  schema: librarySchema,
});

const interview = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/interview" }),
  schema: librarySchema,
});

const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: librarySchema,
});

const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: librarySchema,
});

const templates = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/templates" }),
  schema: librarySchema,
});

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

export const collections = {
  days,
  weeks,
  projects,
  cheatsheets,
  interview,
  resources,
  docs,
  templates,
  pages,
};
