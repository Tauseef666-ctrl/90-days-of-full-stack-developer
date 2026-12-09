import { getCollection, type CollectionEntry } from "astro:content";

export const SECTION_KEYS = [
  "projects",
  "cheatsheets",
  "interview",
  "resources",
  "docs",
  "templates",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const SECTION_TITLES: Record<SectionKey, string> = {
  projects: "Projects",
  cheatsheets: "Cheatsheets",
  interview: "Interview prep",
  resources: "Resources",
  docs: "Guides",
  templates: "Templates",
};

export type SectionEntry = CollectionEntry<SectionKey>;

export function isSectionKey(value: string): value is SectionKey {
  return (SECTION_KEYS as readonly string[]).includes(value);
}

async function allEntries(section: SectionKey): Promise<SectionEntry[]> {
  // The collection name is dynamic here, so the generic overload cannot be inferred.
  return (await getCollection(section as never)) as unknown as SectionEntry[];
}

export async function getSection(section: SectionKey) {
  const entries = await allEntries(section);
  const sorted = [...entries].sort(
    (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title),
  );
  const index = sorted.find((entry) => entry.id === "index");
  const items = sorted.filter((entry) => entry.id !== "index");
  return { index, items };
}

export async function getSectionCards(section: SectionKey) {
  const { items } = await getSection(section);
  return items.map((entry) => ({
    slug: entry.id,
    title: entry.data.title,
    description: entry.data.description,
    order: entry.data.order,
  }));
}

export async function getRootPages() {
  const pages = await getCollection("pages");
  return [...pages].sort((a, b) => a.data.order - b.data.order);
}
