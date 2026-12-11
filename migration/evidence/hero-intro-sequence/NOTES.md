# Hero intro sequence (staged entrance)

Requested order: **Envision / Empower / Evaluate → headline → lead text → buttons → industries (capability strip)**.

## What changed

| File | Change |
| --- | --- |
| `src/components/site/ContentPrimitives.tsx` | `Eyebrow` takes `split`; a pipe-separated eyebrow is wrapped word-by-word (`.lp-eyebrow__w` mask + `.lp-eyebrow__i`, `--i` per word) and carries `data-reveal`. `PageHero` passes `split` when the eyebrow contains `\|` (home only today). |
| `src/components/site/HomeContent.tsx` | Hero button wrapper gets `lp-hero__actions`. |
| `src/components/site/ServiceDetail.tsx` | Hero button row gets `lp-hero__actions` so service heroes follow the same chain. |
| `public/linchpin-native.css` | New "Hero intro sequence" block: `--t-brand / --t-title / --t-intro / --t-actions / --t-caps` offsets on `.lp-hero`, per-word brand masks, headline word delay rebased, lead and actions delays, per-item stagger on `.lp-caps li`. Reduced-motion block extended. |

No new JS: the existing IntersectionObserver `is-in` flag still triggers everything; the ordering is pure CSS `transition-delay`, so nothing is added to the main thread.

## Timings (offset from the hero reveal firing)

| Step | Starts | Stagger |
| --- | --- | --- |
| 1. ENVISION / EMPOWER / EVALUATE | 190 ms | 155 ms per word, each rising behind its own mask |
| 2. Headline | 640 ms | 60 ms per word |
| 3. Lead paragraph | 1160 ms | — |
| 4. Buttons | 1340 ms | — |
| 5. Industries strip | 1520 ms | 70 ms per item |

Below 1024 px the strip sits under the fold, so it drops out of the first-paint chain and
staggers at 60 ms per item when scrolled to (verified: all 8 items reach opacity 1).

## Evidence (dev server, 2026-12-04)

- Stepped frames, stamped with the time actually elapsed since the reveal fired
  (screenshot capture itself costs time, so the file names are measured, not nominal):
  `desktop-t*.png` (hero copy column), `tablet-t*.png`, `mobile-t*.png`.
- `*-settled.png` — final state per viewport, desktop 1440×900, tablet 834×1112, mobile 390×844.
- `tablet-caps-scrolled.png`, `mobile-caps-scrolled.png` — strip revealed on scroll.
- `desktop-reduced-motion.png` — `prefers-reduced-motion: reduce`: brand words at
  `transform: none`, lead and strip at opacity 1, no staged delay (the reduced-motion
  block now also zeroes `transition-delay`).
- Measured order on all three viewports: brand words → headline → lead → buttons → strip.
  Desktop: 191 / 281 ms (brand), 522 ms (headline), 1100 ms (lead), 1272 ms (buttons),
  1518–1962 ms (strip items 1–8).

## Checks

- `npm run typecheck` — passed.
- `npm test` — 17/17 passed.
- `npm run build` — see `build.txt`.

## Gaps

- No commit recorded: this working copy is not a git repository, so the AGENTS.md
  "local code checkpoint" step could not be performed.
- Content, markup semantics, canonical links and media are unchanged; this is animation only.
