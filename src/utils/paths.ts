import type { CollectionEntry } from 'astro:content';

/**
 * Collection ids for folder entries carry the filename (ga-001/index.md).
 * URLs use the bare folder name — one place that decides, used everywhere.
 */
export function entrySlug(entry: CollectionEntry<'entries'>): string {
  return entry.id.replace(/\/index\.md$/, '').replace(/\.md$/, '');
}

export function entryHref(entry: CollectionEntry<'entries'>): string {
  return `/entry/${entrySlug(entry)}/`;
}
