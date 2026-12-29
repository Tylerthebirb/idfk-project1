import type { CollectionEntry } from 'astro:content';

/**
 * Builds the recommended citation line for a record.
 * Plain Chicago-style oral-history form; edit to taste.
 */
export function citationFor(
  entry: CollectionEntry<'entries'>,
  url: string
): string {
  const d = entry.data;
  return `${d.narrator} (narrator), interviewed at ${d.place} on ${d.recorded}, ${d.duration}. “${d.title},” accession ${d.accession}, The Garhwal Archive, ${url}.`;
}
