#!/usr/bin/env node
/* Cuts the flat background out of the three "Our Ideology in Action" illustrations the
 * client supplied, so each one sits on the page as a transparent PNG rather than as a
 * white/beige/yellow rectangle.
 *
 * Sources (kept untouched):  migration/source-media/ideology/*-source.png
 * Output (served):           public/media/ideology/{envision,empower,evaluate}.png
 *
 * Two modes, because the artwork differs:
 *   flood  - the background is cleared only where it connects to the frame edge, so
 *            background-coloured detail *inside* the drawing (the white highlights on
 *            the envision bulb, for instance) is kept.
 *   global - every pixel near a key colour is cleared, wherever it sits. Used for the
 *            evaluate photo, whose two flat halves also show through the glass bulb;
 *            nothing in the subject is near those colours.
 *
 * Edges are feathered: within `hard` of a key colour the pixel is fully transparent,
 * between `hard` and `soft` its alpha ramps, so the cutout keeps its anti-aliasing.
 *
 * Usage: node scripts/cutout-ideology-images.mjs
 */
import {PNG} from 'pngjs';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {resolve} from 'node:path';

const JOBS = [
  {name: 'envision', mode: 'flood', keys: [[255, 255, 255]], hard: 26, soft: 72},
  // hard: 44 also clears the ground shadow (about 26-31 from the backdrop) while the
  // white shirt and the sparkles (about 72 away) stay untouched.
  {name: 'empower', mode: 'flood', keys: [[237, 219, 195]], hard: 44, soft: 60},
  // The two flat halves meet in a one-pixel blended seam, so the colours along the line
  // between them are keyed too.
  // The evaluate artwork is a photo composite, not flat art: its yellow and blue rim
  // light and contact shadows are baked into the pixels, so colour keying either leaves
  // a coloured halo or eats the soft edges of the hands. It is copied through unchanged
  // and framed on the page instead. Swap in flat-style art and it can be keyed like the
  // other two: {mode: 'global', keys: [[255, 223, 0], [0, 175, 251]], blend: 5, hard: 46, soft: 58}.
  {name: 'evaluate', mode: 'copy'},
];

const srcDir = resolve('migration/source-media/ideology');
const outDir = resolve('public/media/ideology');
mkdirSync(outDir, {recursive: true});

const dist = (d, i, [r, g, b]) => Math.hypot(d[i] - r, d[i + 1] - g, d[i + 2] - b);
const nearest = (d, i, keys) => Math.min(...keys.map(k => dist(d, i, k)));

/** Colours along the straight line between two keys — the seam where they meet. */
const withBlends = (keys, steps) => {
  if (!steps || keys.length < 2) return keys;
  const extra = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        extra.push(keys[i].map((c, k) => Math.round(c * (1 - t) + keys[j][k] * t)));
      }
    }
  }
  return [...keys, ...extra];
};

for (const job of JOBS) {
  const {name, mode, hard, soft} = job;
  const src = resolve(srcDir, `${name}-source.png`);
  const out = resolve(outDir, `${name}.png`);
  if (mode === 'copy') {
    writeFileSync(out, readFileSync(src));
    console.log(`${name}: copied through unchanged -> ${out}`);
    continue;
  }
  const keys = withBlends(job.keys, job.blend);
  const png = PNG.sync.read(readFileSync(src));
  const {width: w, height: h, data} = png;
  const idx = (x, y) => (y * w + x) * 4;
  const alphaFor = (d) => d <= hard ? 0 : d >= soft ? 255 : Math.round(((d - hard) / (soft - hard)) * 255);

  let cleared = 0;
  if (mode === 'global') {
    for (let i = 0; i < data.length; i += 4) {
      const a = alphaFor(nearest(data, i, keys));
      if (a < 255) {data[i + 3] = a; if (a === 0) cleared++;}
    }
  } else {
    // Breadth-first from every edge pixel that still looks like the background.
    const seen = new Uint8Array(w * h);
    const queue = [];
    const push = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      const p = y * w + x;
      if (seen[p]) return;
      seen[p] = 1;
      if (nearest(data, p * 4, keys) < soft) queue.push(p);
    };
    for (let x = 0; x < w; x++) {push(x, 0); push(x, h - 1);}
    for (let y = 0; y < h; y++) {push(0, y); push(w - 1, y);}
    for (let q = 0; q < queue.length; q++) {
      const p = queue[q], x = p % w, y = (p - x) / w;
      const a = alphaFor(nearest(data, p * 4, keys));
      data[p * 4 + 3] = a;
      if (a === 0) cleared++;
      push(x - 1, y); push(x + 1, y); push(x, y - 1); push(x, y + 1);
    }
  }
  // Optional choke: grow the cleared region a few pixels into neighbouring pixels that
  // are still close to a key colour — the halo the key colour threw onto the subject.
  if (job.grow) {
    const {hard: gh, soft: gs, steps} = job.grow;
    // A ramp, not a cut: rim pixels (~80 from a key) end up nearly transparent, skin
    // edges (~159) stay opaque, and what is in between gets a soft matte.
    const ramp = (d) => d <= gh ? 0 : d >= gs ? 255 : Math.round(((d - gh) / (gs - gh)) * 255);
    let front = [];
    for (let p = 0; p < w * h; p++) if (data[p * 4 + 3] === 0) front.push(p);
    for (let s = 0; s < steps && front.length; s++) {
      const next = [];
      for (const p of front) {
        const x = p % w, y = (p - x) / w;
        for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const q = ny * w + nx;
          const a = ramp(nearest(data, q * 4, keys));
          if (a >= data[q * 4 + 3]) continue;
          data[q * 4 + 3] = a;
          if (a === 0) cleared++;
          next.push(q);
        }
      }
      front = next;
    }
  }

  // Despill: an edge pixel is the subject composited over the key colour, so undo that
  // mix rather than leaving a yellow, blue or beige halo around the cutout.
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a === 0 || a === 255) continue;
    const alpha = a / 255;
    let best = keys[0], bestD = Infinity;
    for (const k of keys) {const d = dist(data, i, k); if (d < bestD) {bestD = d; best = k;}}
    for (let c = 0; c < 3; c++) {
      data[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - (1 - alpha) * best[c]) / alpha)));
    }
  }

  writeFileSync(out, PNG.sync.write(png));
  console.log(`${name}: ${w}x${h}, ${mode}, ${(cleared / (w * h) * 100).toFixed(1)}% cleared -> ${out}`);
}
