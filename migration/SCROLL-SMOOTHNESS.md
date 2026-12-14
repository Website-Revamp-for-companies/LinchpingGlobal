# Mobile scroll smoothness, late cards, services video gap — 2026-12-14

Status: implemented and verified locally against a production build (`next build` + `next start`).
Not pushed, not deployed. Evidence: `migration/evidence/scroll-smoothness/`.
Measured with `scripts/scroll-audit.mjs` (390x844 @3x, touch, 4x CPU, full-page finger flings,
median of 2 runs). Absolute frame times are inflated by headless software rasterisation; compare
before against after.

## Reported
1. Scrolling on mobile is not smooth.
2. Cards appear late.
3. /services/: each service card shows the video in half the frame; the other half is empty.

## Root causes
- **Scroll jank (GPU/raster, invisible to the earlier main-thread profiling).** A full-screen fixed
  layer of three 46vmax blobs with `filter: blur(70px)` and an animated `border-radius` morph is
  re-rastered and re-blurred every frame. Every glass card (`backdrop-filter: blur(22px)`) moves
  over that fixed layer while scrolling, so each visible card's backdrop is re-filtered every frame.
  Every split-heading word also held a permanent `will-change: transform` layer.
- **Off-screen work.** SVG scene loops (dash offsets, scans, pulses) animate paint properties and
  kept running in sections far off screen.
- **Late cards.** Reveals fired only once 12% of an element was inside a viewport shortened by 6%,
  then faded for 1s after a desktop row stagger (90ms × index). On a phone the grid is one column,
  so the 4th card waited ~360ms extra. Median: 1.0–1.2s from entering the screen to fully shown.
- **/services/ scroll fight.** The section scroll-spy called `scrollIntoView({behavior:'smooth'})`
  on the sticky tab, which can scroll the page and interrupt a fling.
- **Services video gap.** The frame was `aspect-ratio: 1`; the footage is 16:9. A `<video>` is a
  replaced element: `position:absolute; inset:0` keeps its intrinsic height, so it filled 56% of the
  square and the rest was empty. Same bug on the service-detail / SIMQO hero frame (4:3.2).

## Fixes
- `≤1024px or hover:none`: blobs drawn as radial gradients (same glow, drift kept, morph dropped);
  `backdrop-filter` removed from glass cards (only already-blurred glow sits behind them; fill and
  borders unchanged); `will-change` on split words only until revealed; reveal stagger capped at
  2 steps, fade .7s, observer triggers 12% before the element enters. Hero choreography unchanged.
- All widths: sections more than 25% of a viewport away pause their CSS animations (`lp-offscreen`).
- Scroll-spy scrolls only the tab strip horizontally.
- Service video frames are 16:9 and the video is sized 100%/100% with `object-fit: cover`
  (VR clip is 1.97:1, a sliver of its sides is cropped). Desktop sticky column behaviour unchanged.
- Visual check: `cmp-*.png` (left before, right after) — no visible difference.

## Results (median)
| route | frame p50 ms | smooth frames | reveal p50 ms |
|---|---|---|---|
| /services/ | 100 → 16.7 | 1.8% → 58% | 1026 → 445 |
| /about-us/ | 117 → 33 | 0% → 29% | 1224 → 513 |
| /products/simqo/ | 100 → 33 | 1.1% → 34% | 1111 → 496 |
| / | 133 → 50 | 0% → 16% | 1118 → 467 |
| /portfolio/ | 233 → 167 | 0% → 13% | 1210 → 954 |
Service card frame (`svc-*.png`): mobile 351x351 box / 349x196 video → 351x197 / 349x195 (filled);
desktop 579x579 / 577x324 → 579x325 / 577x323.

## Gaps / next action
- /portfolio/ is still dominated by the 20MB WebGL 3D tour booting on the shared main thread when
  it is reached. Option (needs owner decision): on phones load the tour only on tap.
- Not verified on a physical device; real-device GPU numbers will differ from headless.
- Pre-existing unrelated test failure: `/contact-us/ is missing approved content: hello@linchpinglobal.net`.
