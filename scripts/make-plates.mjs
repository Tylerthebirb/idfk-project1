// Generates placeholder "specimen plate" SVGs for each sample entry.
// Deterministic (seeded) so repeated runs produce identical files.
// Before launch, replace each images/plate-XX.svg with the real digitised
// photograph under the same filename — frontmatter needs no change.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../src/content/entries', import.meta.url).pathname;

const INK = '#211E18';
const PAPER = '#F3EEE2';
const GERU = '#A04827';

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function speckle(rand, n, w, h, fill, opacity) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = (rand() * w).toFixed(1);
    const y = (rand() * h).toFixed(1);
    const r = (0.6 + rand() * 1.6).toFixed(1);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;
  }
  return out;
}

function plate(accession, num, seed) {
  const rand = mulberry32(seed);
  const W = 1200;
  const H = 800;
  const ghost = accession.replace('GA-', '');
  // a wandering "river" hairline, seeded
  let d = `M 80 ${(180 + rand() * 120).toFixed(0)}`;
  let x = 80;
  while (x < W - 100) {
    x += 90 + rand() * 120;
    const y = 140 + rand() * 360;
    d += ` Q ${(x - 50).toFixed(0)} ${(y).toFixed(0)} ${Math.min(x, W - 90).toFixed(0)} ${y.toFixed(0)}`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  <rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="none" stroke="${INK}" stroke-opacity="0.55" stroke-width="2"/>
  <rect x="52" y="52" width="${W - 104}" height="${H - 104}" fill="none" stroke="${INK}" stroke-opacity="0.25" stroke-width="1"/>
  ${speckle(rand, 220, W - 160, H - 160, INK, 0.05)}
  <path d="${d}" fill="none" stroke="${INK}" stroke-opacity="0.18" stroke-width="1.5"/>
  <text x="600" y="430" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="200" fill="${INK}" fill-opacity="0.07" text-anchor="middle" letter-spacing="10">${ghost}</text>
  <rect x="52" y="${H - 124}" width="220" height="40" fill="${GERU}"/>
  <text x="66" y="${H - 98}" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="17" fill="#F3EEE2" letter-spacing="2">${accession} · PL.${num}</text>
  <text x="${W - 66}" y="${H - 98}" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="13" fill="${INK}" fill-opacity="0.55" text-anchor="end" letter-spacing="2">SPECIMEN PLATE</text>
  <text x="66" y="76" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="13" fill="${INK}" fill-opacity="0.6" letter-spacing="3">THE GARHWAL ARCHIVE — DIGITISATION PLACEHOLDER</text>
</svg>`;
}

const plan = {
  'ga-001': 2, 'ga-002': 2, 'ga-003': 2, 'ga-004': 2, 'ga-005': 2,
  'ga-006': 2, 'ga-007': 2, 'ga-008': 2, 'ga-009': 2, 'ga-010': 3,
};

for (const [slug, count] of Object.entries(plan)) {
  const accession = slug.toUpperCase().replace('GA-', 'GA-');
  const dir = join(ROOT, slug, 'images');
  mkdirSync(dir, { recursive: true });
  for (let i = 1; i <= count; i++) {
    const seed = slug.charCodeAt(3) * 1000 + i * 17;
    const num = String(i).padStart(2, '0');
    writeFileSync(join(dir, `plate-${num}.svg`), plate(accession, num, seed));
  }
}
console.log('plates written');
