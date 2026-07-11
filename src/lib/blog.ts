import type { CollectionEntry } from "astro:content";

export type BlogEntry = CollectionEntry<"blog">;

export function getBlogPath(entry: BlogEntry) {
  return `/blog/${entry.id}/`;
}

export function formatBlogDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function getBlogRouteSlugs(entry: BlogEntry) {
  return [entry.id, ...(entry.data.aliases ?? [])];
}

export function getBlogCategories(entries: BlogEntry[]) {
  return [...new Set(entries.map((entry) => entry.data.category))].sort((a, b) =>
    a.localeCompare(b)
  );
}

/** Categories that often sit next to each other in the journal. */
const relatedCategoryGroups: string[][] = [
  ["Web Development", "Design Systems"],
  ["AI & ML", "Data & Analytics"],
  ["Adobe Experience Manager", "Web Development"],
  ["Security", "Web Development"],
];

function relatedCategoriesFor(category: string): string[] {
  const groups = relatedCategoryGroups.filter((group) => group.includes(category));
  const set = new Set<string>([category]);
  for (const group of groups) {
    for (const item of group) set.add(item);
  }
  return [...set];
}

/**
 * Prefer same category, then adjacent lanes. Cap so "related" stays a short list.
 */
export function getRelatedBlogPosts(entry: BlogEntry, allPosts: BlogEntry[], limit = 3): BlogEntry[] {
  const others = allPosts.filter((item) => item.id !== entry.id);
  const relatedCats = relatedCategoriesFor(entry.data.category);

  const sameCategory = others.filter((item) => item.data.category === entry.data.category);
  const adjacent = others.filter(
    (item) =>
      item.data.category !== entry.data.category && relatedCats.includes(item.data.category),
  );

  const picked: BlogEntry[] = [];
  const seen = new Set<string>();

  for (const pool of [sameCategory, adjacent]) {
    for (const item of pool) {
      if (seen.has(item.id)) continue;
      picked.push(item);
      seen.add(item.id);
      if (picked.length >= limit) return picked;
    }
  }

  return picked;
}