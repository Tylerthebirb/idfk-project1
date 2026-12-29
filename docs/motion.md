# Motion principles — The Garhwal Archive

How this site is allowed to move, and how it is not. The full rules live as
comments at the top of `src/styles/global.css`; this note is the reasoning.

## Where motion is allowed

Three mechanisms, nothing else:

1. **Reveal on scroll** (`data-reveal`, section 17 of the stylesheet) —
   records and section blocks enter as they come into view.
2. **Filter re-entrance** (archive page script) — when a filter changes, the
   results re-enter once.
3. **The ticker strip** (accession marquee) — the one continuously moving
   element; it pauses on hover and disappears as motion under
   `prefers-reduced-motion`.

Hover and focus feedback is 120ms colour work only — no scale, no slides,
no glow.

## The principles, applied

- **Origin awareness.** Reveals enter from below — the direction the reader
  is travelling. Filtered results re-enter from above, rising out of the chip
  row that changed them, because that is where the change came from.
- **Staggering.** Siblings delay by 45ms steps (`--stagger`), capped at
  three steps so a long list never keeps anyone waiting.
- **Under 300ms.** Three duration tiers — 120ms feedback, 180ms toggles,
  240ms scene changes. Nothing slower except the ticker's steady crawl.
- **Interruptible.** Every effect is a *transition*, not a keyframe
  animation; reversing a state reverses the motion instantly, mid-flight.
  The ticker pauses on grab, resumes on release.
- **Slow in / slow out.** Enter on `--ease-out` (exponential-out feel);
  two-way moves on `--ease-io` so nothing snaps on the way back.
- **Doherty threshold.** The slowest scene change — swapping the Plates and
  Index views — is 240ms, well inside the 400ms within which an interaction
  still "feels" instant.
- **Fitts's law.** Every interactive target — the single button, the chips,
  nav links, ticker items — is at least 44px tall.
- **Rubber banding, contained.** The ticker's scroll never escapes its strip
  (`overflow: hidden`, `overscroll-behavior: contain`); the page behind it
  never moves.
- **No layout jump.** Media carry explicit dimensions; the ticker has a fixed
  height; `scrollbar-gutter: stable` keeps the page from shifting when a
  scrollbar appears; filter changes replace state in place with
  `history.replaceState` rather than navigating.

## What was removed with the revision

Button arrows, pill buttons, gradients and glow, oversized hero type,
three-column card grids, decorative word dots, blinking status dots,
typewriter effects and every "seamless/unlock/journey"-style flourish.
Left alignment everywhere; one button; three brand colours.
