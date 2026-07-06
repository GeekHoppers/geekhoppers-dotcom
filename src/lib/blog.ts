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