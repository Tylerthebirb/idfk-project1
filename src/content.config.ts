import { defineCollection, z } from 'astro:content';

/**
 * Collection: entries
 * One folder per story in src/content/entries/<slug>/ containing index.md
 * and the digitised image files. The schema is the gatekeeper:
 * a missing alt text fails the build on purpose.
 */
const entries = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      accession: z.string().regex(/^GA-\d{3}$/, 'Accession numbers follow the form GA-000'),
      title: z.string().min(1),
      category: z.enum(['oral', 'lang', 'ritual', 'everyday', 'photo']),
      valley: z.enum(['alaknanda', 'bhagirathi', 'mandakini', 'pindar']),
      narrator: z.string().min(1),
      language: z.string().min(1),
      // YAML parses ISO dates to Date objects; accept both, normalise to ISO
      recorded: z
        .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.date()])
        .transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10))),
      place: z.string().min(1),
      duration: z.string().min(1),
      summary: z.string().min(20),
      photos: z
        .array(
          z.object({
            image: image(),
            // Alt text is mandatory for every plate. Empty alt fails the build.
            alt: z.string().min(1, 'Every plate requires alt text.'),
            caption: z.string().optional(),
          })
        )
        .default([]),
      lexicon: z
        .array(z.object({ term: z.string().min(1), gloss: z.string().min(1) }))
        .default([]),
      transcript: z
        .array(
          z.object({
            time: z.string().min(1),
            speaker: z.string().min(1),
            line: z.string().min(1),
          })
        )
        .default([]),
      audio: z.string().optional(),
      programme: z.enum(['youth']).optional(),
      sample: z.boolean().default(false),
    }),
});

/**
 * Collection: people
 * Field recordists and editors who prepare the records.
 */
const people = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    place: z.string().min(1),
  }),
});

export const collections = { entries, people };
