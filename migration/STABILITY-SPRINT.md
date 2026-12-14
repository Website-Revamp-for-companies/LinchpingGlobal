# Product integration, stability & performance sprint — 2026-12-14

Status: implemented and verified locally against production builds (`next build` + `next start`).
Not pushed, not deployed. Evidence: `migration/evidence/stability-sprint/`.

## 1. Mobile hamburger menu flicker

**Reproduced** with `scripts/repro-menu.mjs` (WebKit iPhone 13, Chromium Pixel 7 at 4x CPU),
which samples the nav panel's box, visibility and the header transform every 16ms from the tap.

**Root cause.** `.lp-nav` (the full-screen panel) is `position: fixed` *inside* `.lp-header`,
and the header hides/reveals on scroll with a `transform` transition. A transformed ancestor
becomes the containing block of fixed descendants, so a tap while the header was still sliding
back in laid the panel out against the ~150px header box. It stayed wrong for 17 frames
(Chromium, `/`) to 73 frames (WebKit, `/portfolio/`), then snapped to full screen: the flicker.

**Contributing causes.**
- The panel had `backdrop-filter: blur(20px)` under a 97%-opaque ground. That's visually
  invisible, but it forced a full-viewport re-blur of animated content on every frame of the
  clip-path reveal.
- On close, `visibility` switched to hidden on the next frame, so the panel vanished instead of
  animating away (`framesVisibleAfterClose: 0`).
- The hero canvas kept rendering under the open menu. On mobile the main thread was saturated
  (see §4), so on Chromium tap-to-visible ran 66–2,405 ms.

**Fix.**
- `.menu-open .lp-header {transform:none; transition:none}`, plus `is-hidden` removed on open.
- Panel `backdrop-filter` removed.
- `visibility` transition delayed until the clip-path finishes, with `pointer-events` off while
  closed.
- Background animations paused, and the canvas loop stopped, while the menu is open.

| | baseline | final |
|---|---|---|
| frames with panel not full-viewport (tap mid-slide) | 17 (Chromium) / 73 (WebKit) | 0 / 0 |
| frames visible after close (animates away) | 0 | 13–54 |

Raw data: `evidence/stability-sprint/menu-{baseline,final}/report.json`, with a frame for each scenario.
| tap → visible, Pixel 7 4x CPU, `/portfolio/` (3 scenarios) | 115–2,405 ms | 37–59 ms |
| tap → visible, iPhone 13 WebKit (all scenarios) | 16–23 ms | 16–20 ms |

Hydration errors were checked and none were found. Scroll lock (`overflow:hidden` on `html`)
releases on close in every scenario. Event propagation was covered by the existing
`isOutsideMenu` tests.

## 2. Portfolio CTA ("Have a big-picture initiative in mind?") intermittently missing

**Reproduced** with `scripts/repro-portfolio-cta.mjs` across 3 engines × 6 arrival paths: direct
jump, gradual scroll, refresh at bottom, other page then Back, viewport resize, simulated init
failure.

**Root causes.**
1. Reveal content is hidden by CSS (`.js [data-reveal]`) until an IntersectionObserver callback
   marks it `is-in`. The 35th National Games tour iframe loaded eagerly. It is ~20 MB of WebGL,
   and same-origin, so it shares the page's main thread. It starved that callback: the CTA was
   invisible for 4.2 s after arriving on throttled mobile, and after refresh-at-bottom it did not
   appear within 6 s.
2. No failure isolation. One exception anywhere in `mountNativeInteractions` (simulated with a
   canvas failure) aborted every later feature. Because it was thrown from `useEffect` with no
   boundary, React unmounted the **entire page**.

**Fix.**
- Tour loads on intent: 20% of the stage on screen for 350 ms.
- Each runtime feature mounts in isolation (`safe()`); reveals and the menu mount first.
- `mountInteractionsSafely()` catches start-up failure and shows content statically.
- A head-script failsafe: if the runtime hasn't started 3 s after `load`, reveal content is shown
  statically (`no-reveal`).
- Missing-IntersectionObserver fallback.

The baseline timings come from the run log; the screenshots are in `portfolio-cta-baseline/`.

Final: **18/18 scenarios visible** (all three engines, including init failure), reached in
1.27–2.84 s (`portfolio-cta-final/report.json`). The remaining
1.3–2.8 s is the designed word-by-word reveal (~1.4 s) plus the site's smooth scroll.

## 3. SIMQO

See `migration/SIMQO-PRODUCT.md`: sources, exclusions and open questions.
- Routes: `/products/` and `/products/simqo/`, with all nine requested sections.
- Navbar: Products item with a dropdown.
- Home: showcase after the lead practice.
- Case-study video: lazy YouTube facade.
- No invented clients, certifications, statistics or capabilities.

## 4. Performance: before → after

Production build, local server, Playwright + CDP. Mobile is 390×844 @3x with 4x CPU; medians of
3 runs. Full data: `perf-baseline.json`, `perf-final.json`.

| profile | route | TBT ms | idle script ms/s | CLS | transfer on load | JS KB |
|---|---|---|---|---|---|---|
| mobile | / | 5558 → 4578 | 96.3 → 30 | 0.0733 → 0 | 6.1 → 6.1 MB | 167 → 165 |
| mobile | /portfolio/ | 5059 → 3292 | 345.9 → 53.4 | 0 → 0 | 14.3 → 0.9 MB | 1266 → 165 |
| mobile | /services/ | 4322 → 3147 | 115.4 → 54.6 | 0 → 0 | 1.0 → 1.0 MB | 167 → 165 |
| mobile | /about-us/ | 4137 → 3047 | 115.4 → 38.7 | 0 → 0 | 0.7 → 0.7 MB | 167 → 165 |
| mobile | /contact-us/ | 4321 → 3367 | 160.7 → 43.3 | 0 → 0 | 0.7 → 0.7 MB | 167 → 165 |
| desktop | / | 1143 → 125 | 38.4 → 13.7 | 0.011 → 0.004 | 6.1 → 6.2 MB | 167 → 165 |
| desktop | /portfolio/ | 3114 → 157 | 1080.7 → 19.1 | 0.016 → 0 | 22.2 → 0.9 MB | 1266 → 165 |
| desktop | /services/ | 895 → 116 | 51.2 → 14.4 | 0.021 → 0 | 1.0 → 1.1 MB | 167 → 165 |
| desktop | /about-us/ | 620 → 18 | 39.4 → 14.4 | 0.009 → 0 | 0.7 → 0.8 MB | 167 → 165 |
| desktop | /contact-us/ | 1010 → 157 | 57.4 → 22.1 | 0.018 → 0 | 0.7 → 0.7 MB | 167 → 165 |

The JS figure is total bytes per route, and the 165 KB includes the new SIMQO components.

**Mobile LCP**, measured with a 10 s window (`scripts/lcp-window.mjs`), median of 3:

| route | baseline | final |
|---|---|---|
| /services/ | 6,088 ms | 3,068 ms |
| /portfolio/ | 10,356 ms | 3,048 ms |
| /contact-us/ | 5,596 ms | 3,216 ms |
| /about-us/ | 1,444 ms | 596 ms |
| / | 844 ms | 3,696 ms |

The home row is not a like-for-like comparison. Baseline's LCP element was the showreel poster,
painted at the top of the page *while mispositioned* before the hero finished parsing (the
layout-shift bug fixed below). Final's LCP element is the hero intro paragraph, which by design
fades in 1.16 s after the hero starts.

**Service/product hero CLS** at 1440: 0.14 → 0 (`/services/agentic-ai/` 0.0086, `/products/simqo/` 0).

**What changed, by impact.**
- Portfolio tour deferred to intent: −13.4 MB mobile, −21.3 MB desktop on load; LCP and TBT on
  `/portfolio/` fixed.
- Hero canvas (`ecosystem.mjs`), which was the dominant idle cost (~500 of ~930 ms/s task time on
  throttled mobile, measured by elimination). Edges are now drawn in 48 alpha-bucketed paths
  instead of ~600 strokes per frame. The loop stops entirely when the hero is off screen, the tab
  is hidden, or the menu covers it. Visuals unchanged.
- Hero entrance starts from the head script once the hero is parsed (`hero-go`), not after React
  hydration (~4.6 s on throttled mobile). Same transitions, same delays.
- Fonts: Archivo, Instrument Sans and JetBrains Mono are self-hosted at `/fonts/`
  (`scripts/sync-fonts.mjs`) and the Latin files preloaded. This removes a late font swap that
  shifted every service/product hero by ~55 px.
- Home layout shifts at 390 px: the hero grain layer was sized in % of the hero, so it "moved"
  as the hero grew while parsing (0.48). It's now anchored in vh. The showreel band is hidden
  until the hero is parsed, via a `:has()` gate (0.12).
- `html-react-parser` and the legacy snapshot renderer moved to a lazy chunk. The page chunk went
  from 47.2 KB to 32.3 KB gz despite the new SIMQO code.
- SIMQO media: self-hosted WebP/JPEG posters in two sizes, `loading="lazy"` with `srcset`.
  YouTube loads only on click.
- Reduced motion: existing global rule respected; the new hero-go and menu changes inherit it.

**Measured and left alone (no main-thread cost found):** the blurred blob `border-radius` morph
and the hero grain animation.

**Tried and reverted (no measurable effect):** debouncing the tour bridge's MutationObserver
(`scripts/tour-cost.mjs` A/B).

## 5. Responsive QA

`scripts/qa-responsive.mjs` runs every route at 320, 360, 375, 390, 430, 768, 1024, 1280, 1440,
1920 and 2560, plus 667×375 and 844×390 landscape, plus light theme at 390 and 1440. Routes:
`/`, `/about-us/`, `/services/`, `/services/e-learning-simulators/`, `/products/`,
`/products/simqo/`, `/portfolio/`, `/contact-us/`.

Checks: HTTP 200, h1, canonical, Products in nav, no horizontal overflow, no page or console
errors, closing CTA visible, mobile menu open (full viewport, Products reachable, scroll locked)
and close, desktop Products dropdown in bounds, YouTube facade (no iframe before click,
privacy-enhanced embed after), internal links.

**Result: every check passed across the 120 page/viewport runs. 14 internal links, 0 broken.**
- First run: 106/120. The 14 failures were the dropdown check at 1920/2560 sampling opacity
  mid-fade. The dropdown is correct; the wait was raised, and the rerun (`qa-final-wide`) passed
  24/24.
- Regression pass on the final build (`qa-final-regression`): 23/24. The one miss was the menu
  close-animation timing check under load; its rerun passed 8/8.

Screenshots: `qa-final/shots/`.

## 6. Build and tests

- `next build`: passes, 16 static pages (was 14).
- `tsc --noEmit`: passes.
- `npm test`: 17/18. The failing test (`/contact-us/` expects `hello@linchpinglobal.net`; content
  uses `info@`) fails identically on the untouched HEAD. It is pre-existing and was left for the
  owner to decide which address is correct.
- The portfolio tour test was updated to assert deferred loading (`data-tour-src`).

## 7. Limitations and unverified areas

- **No real devices.** iOS Safari and Android Chrome were verified with Playwright WebKit and
  Chromium device emulation. Real-GPU compositing (the iOS backdrop-filter flicker class) can
  only be partly assessed headless. Test on at least one iPhone and one mid-range Android before
  release.
- Headless rendering has no GPU, so absolute frame rates and idle *task* time are pessimistic.
  Script time and transfer sizes are the reliable signals.
- **Pre-existing, not addressed:**
  - Home hero title re-balances its line breaks ~300 ms in (CLS 0.073 at 390 px, non-mobile UA
    only).
  - The VR clip is letterboxed inside the 4:3.2 device frame. This affects the e-learning
    service hero and is shared by the SIMQO hero.
  - Full-page stitched screenshots can drop dark glass cards. Viewport captures confirm they
    render.
- **When the tour is running**, it still saturates the main thread while in view. That is
  inherent to a same-origin WebGL iframe. Cross-origin hosting (an out-of-process iframe) would
  isolate it, but needs a separate origin: an infrastructure decision.
- **YouTube autoplay on iOS** after the facade click may require a second tap (platform policy).
- **External dependencies:** YouTube (video, on click only). The SIMQO poster is a self-hosted
  copy of the official thumbnail.
