# The Garhwal Archive

A student-led digital archive of oral histories, language and daily memory from
Garhwal, Uttarakhand. Documentary / digital-museum style, built as a static
Astro 5 site with **no third-party requests at runtime** (fonts self-hosted,
images and audio local).

This is the full project with the **anti-slop revision** applied throughout,
the motion principles encoded in the stylesheet, and the 404 page included.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # serve the build
```

Requires Node 18+ (tested on Astro 5.18).

## Structure

```
src/
  content/entries/ga-NNN/   one folder per story: index.md + images/
  content/people/           field recordists & editors
  content.config.ts         zod schema — the gatekeeper (alt text required!)
  data/                     site.ts · categories.ts · valleys.ts
  layouts/Base.astro        shell: fonts, skip link, reveal observer
  components/               Header, Footer, Ticker, EntryCard, IndexRow,
                             AudioBlock, TranscriptBlock, LexiconTable,
                             PhotoGrid, CitationBox, PrevNext, ValleyMap, Aipan
  pages/                    index · archive · entry/[slug] · map · youth ·
                             contribute · about · privacy · terms · cookies · 404
  styles/global.css         the design system + motion rules (read the header)
  utils/                    citation.ts · paths.ts
docs/
  consent-form.md           field consent form (DPDP 2023 + performer rights)
  motion.md                 the motion principles, in plain language
scripts/
  make-plates.mjs           regenerates placeholder specimen plates
```

## The un-slop revision — what changed

Removed everywhere: button arrows, pill buttons, gradients and glow, oversized
hero type, three-column card grids, fake testimonials and statistics, centred
paragraphs, decorative word dots, blinking status dots, typewriter effects,
and "seamless/unlock/journey" phrasing. Enforced: left alignment everywhere;
a single button style (solid geru, 44px tall, one line); a 13px type floor;
no page-level horizontal scroll; no layout jump (sized media, fixed ticker
height, `scrollbar-gutter: stable`, in-place filter state); three brand
colours only — paper `#F3EEE2`, ink `#211E18`, geru `#A04827` — with
everything else a tint or shade of those three; a hero that states the
business plainly and offers one clear action (contribute) beside one plain
link (browse). The one permitted shadow is a warm hairline.

## Motion principles

Documented in `docs/motion.md` and in the header of `global.css`: origin
awareness (reveals enter from the direction of travel, filtered results rise
from the chip row), 45ms staggering capped at three steps, three duration
tiers all under 300ms, transitions instead of keyframes so every effect is
interruptible, slow-in/slow-out easings, a 240ms ceiling on scene changes
(Doherty), 44px touch targets (Fitts), contained ticker scroll, and a full
`prefers-reduced-motion` bypass.

## Adding a real record

1. Create `src/content/entries/ga-0NN/` with `index.md` and an `images/` folder.
2. Fill the frontmatter — every photograph **must** carry alt text or the
   build fails (by design). Transcript lines, lexicon words and photographs
   are optional structured blocks.
3. Replace the placeholder `images/plate-0N.svg` with the digitised
   photograph under the same filename, and rewrite the alt text to describe
   the real photograph.
4. Put the signed consent form on file first (`docs/consent-form.md`).

## Before launch — replace the samples

- `GA-001`–`GA-010` are **sample records**, flagged `sample: true`; the entry
  page shows a development note for them. Replace with real interviews or
  remove the flag.
- The plate photographs are generated placeholders
  (`node scripts/make-plates.mjs` regenerates them).
- `contactEmail` in `src/data/site.ts` is `archive@example.org` — set the
  real address. It is quoted in the privacy, terms and contribute pages.
- `astro.config.mjs` carries a placeholder Netlify site URL — set the real
  one; it is used to build citation URLs.

## Compliance & accessibility notes

- India's DPDP Act 2023: privacy / terms / cookies pages; no cookies are set
  and the site collects nothing beyond what a record needs; minors' records
  require guardian consent; withdrawal right honoured on request.
- Performers keep their rights under the Copyright Act; photographs are
  lent, scanned, returned.
- The project accepts no foreign contributions and runs no advertising.
- Accessibility: skip link, 44px targets, visible focus, AA/AAA contrast in
  both light and dark blocks, `prefers-reduced-motion` respected, all images
  carry alt text (enforced by the content schema).
