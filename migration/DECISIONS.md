# Decisions and known limitations

- Original public page order: Home, About Us, Services, Portfolio, Contact Us. Additional public navigation routes are recorded when found; query URLs and files are excluded from route discovery.
- First milestone: capture-driven visual baseline, not final native component implementation. Use original styles and server HTML transformed into React elements to minimize visual guessing. No WordPress PHP server or runtime CMS is required for imported routes.
- Next.js Pages Router is deliberately used to preserve per-route original html/body classes and head styles at server render. User did not explicitly choose a router.
- Legacy scripts are inventoried, not executed, in the new site. Native navigation, mobile menus, animations, counters, carousels, embedded media and forms need inspection, replacement and testing. Native browser markup can work without scripts, but not all original behavior will work.
- Assets are saved locally when publicly available from the original origin. Third-party assets/iframes are recorded as external; failed assets remain referenced and flagged. CSS URLs and standard media attributes are handled; dynamically generated URLs, JSON-based widget configs, unusual srcsets and streaming media need manual review.
- The comparison uses same viewport dimensions and captures initial and scrolled full-page states; motion and video frames can vary. No numerical threshold automatically approves a page.
- No live site edits, deployments, form submissions, or production changes. Do not commit credentials or personal data. Keep REA project in a separate folder/branch.

## v0.2 homepage corrective checkpoint (from commit 5efbcdc)
- Baseline screenshots showed 36 Elementor-invisible elements, missing counter values and hidden WhatsApp widget. Added a local browser interaction module; no legacy scripts executed. Original markup and design CSS remain the baseline; this is not the final native React component refactor.
- Mobile menu and sticky-header behavior are first-pass native approximations; exact original open-state geometry and scroll behavior still need live comparison. Reference newsletter widget is empty in the original HTML; no form invented. Original hero buttons link to `/` in the capture; preserved, not silently changed.
- Added opt-in local font localization and a labeled comparison run to preserve previous screenshot evidence. Comparison now allows time for scroll animations to finish; timing differs from v0.1. No new visual parity percentages claimed.
- Node syntax and existing 3 utility tests passed in authoring environment. npm offline install failed (dependencies unavailable); Chromium navigation returned ERR_BLOCKED_BY_ADMINISTRATOR. Native Next.js verification must run on Ubuntu. No production actions taken.

## v0.4 all-pages checkpoint
- All five public routes imported. All three home v0.3 functional suites passed; do not re-run capture. See progress.json for per-viewport differences and existing reports. About Us, Services and Contact Us have nearly identical settled full-page pixels; initial state and page-specific behavior still require verification.
- Portfolio comparison screenshots show a blank iframe in desktop/mobile previews, and the tablet iframe rendered. The original tour has its own interactive assets and is not included in the archive. Keep original embed until an owner-supplied static export with index.html is imported; never represent it as independently hosted before import and testing. Importer preserves directory layout, rejects symlinks and common server/executable files, and refuses overwrite. Trusted original tour export only; its scripts have not been audited. Rebuild/restart after importing.
- All original captured form widgets are empty, including contact widget 777c962 and newsletter widget 6357006. A rendered-source audit collects labels/field definitions (no values or hidden fields), blocks write requests, and submits nothing. Do not fabricate an endpoint or collect real submissions until owner confirms configuration.
- v0.4 adds shared browser tests for all 15 route/viewport combinations, blocking remote requests and write methods. This suite does not establish virtual tour behavior or form submission parity. Unit tests pass locally; actual browser/type/build verification remains outstanding.
- The original screenshots and earlier progress are retained. Runtime still parses captured markup; clean native component conversion and initial-state/animation refinements remain separate work.

## Content modernization checkpoint (content-v3)
- Replaced captured WordPress/Elementor page bodies with typed content modules and maintainable native React components for all five public routes. The original Linchpin logo, media, home video, portfolio imagery, blue/lime palette, DM Sans typography and split-hero visual language remain in use. This is not a redesign and does not use the REA implementation.
- Implemented the supplied website content master. Proposed service-detail routes remain deferred; current service CTAs use in-page anchors. The portfolio contains only the confirmed 35th National Games item, with no fabricated clients, case studies or outcomes.
- Retained the verified Gmail address until `hello@linchpinglobal.net` is confirmed. Social labels have no fabricated destinations. Newsletter and contact delivery are visibly unconfigured; no form endpoints or subscriptions were invented.
- The owner-supplied tour is used from `/35th_national_games_tour/index.html` and remains unchanged and uncommitted. The local entry path is browser-verified, but complete scene, hotspot, audio/video and network-independence testing remains outstanding.
- Added route-specific title, description, canonical and Open Graph metadata plus accessible logo text, semantic headings and keyboard-operable navigation. The responsive menu activates at 1100px to prevent navigation collisions.
- `npm test` passed 4/4, direct TypeScript checking passed, the production build passed, and `content-v3` browser verification passed all 15 route/viewport combinations. These local checks do not validate commercial claims, external service delivery or every interaction inside the tour.
- Claims and unresolved destinations are listed in `docs/CONTENT-REVIEW.md`; implementation and evidence are summarized in `docs/CONTENT-MIGRATION-PROGRESS.md`. No source-site mutation, push or deployment occurred.

## Approved logo asset checkpoint
- Replaced the constructed SVG-and-text header/footer logo with the owner-specified animated WebP from `/home/user/Linchpin/Website_revamping/public/media/logo.webp`.
- Preserved the supplied file byte-for-byte at `/public/media/logo.webp`; its source and destination SHA-256 are `42f92c22fbbb98c61ea61e8c4cf9aa6dd1b607135ff2f1fb5de7417327350665`.
- The standalone SVG pin remains only as a decorative marquee separator and is not presented as the company logo.

## Our Lead Practice section footage (VR headset clip)
- The home page "Our Lead Practice — E-Learning, VR & Simulation Training" device frame
  now plays real footage instead of the code-rendered `LiveScene kind="vr"` scene, at the
  owner's instruction.
- Source is Linchpin Global's own SIMQO product film (YouTube `oq4yDEmn1TY`). Every frame
  of the 109 s master was reviewed before cutting; shot map and reasoning in
  `migration/VR-CLIP-FRAME-ANALYSIS.md`.
- Owner's direction: no SIMQO branding, show mainly the person wearing the VR headset.
  Only the 16.20-18.80 s shot meets that, so the clip is that shot, cropped to drop the
  `simqo` corner watermark, looped forward-and-back to ~5.2 s.
- The clip is produced by `scripts/make-training-clip.mjs`, so the cut can be re-derived
  or re-timed from the master; the master itself is not committed.
- Evidence: `migration/evidence/home/training-vr-clip/` (desktop, tablet, mobile).

## Intelligent Automation tiles play the capability footage
- The five bento tiles previously showed code-rendered scenes (`LiveScene`) and
  `ServiceVisual` diagrams; at the owner's instruction each now plays the supplied
  capability clip that matches it.
- Voice-Based Command Center and Automated Coding Agents share one 10 s take, so
  `scripts/make-automation-clips.mjs` splits it: 0-4 s (voice agent) and 4-10 s (coding
  agent, tests, deploy) into `public/media/automation/`. The other three tiles play
  `public/media/hero/computer-vision-detection.mp4`, `wall-simulation.mp4` and
  `wall-moderation.mp4` directly, so nothing is duplicated on disk.
- `preload="none"` on every tile video: Chrome fetches and plays each clip only once its
  tile is on screen, and pauses it again when it scrolls away.
- Open question for the owner: the Satellite & Drone Intelligence tile plays the street
  object-detection clip, the only computer-vision footage supplied. It is the right
  service, but not satellite or drone imagery.
- Follow-up at the owner's request: the "Calling, Documents & Campaigns" tile was removed
  from the bento, and "Multi-Agent Orchestration" changed from a 200px thumbnail beside
  text to a full-width tile like the others, so its agent-network clip plays at the card's
  full width with the label beneath. The bento is now four tiles; `wall-moderation.mp4`
  stays in `public/media/hero` because the home hero showreel still plays it.

## Our Ideology in Action: client illustrations
- The pinned frame previously held a code-rendered SVG scene per step. At the owner's
  instruction it now shows the three illustrations they supplied: Envision, Empower,
  Evaluate, cross-fading as the section scrubs. Below 1024px the section unpins, so each
  step carries its own illustration inline instead.
- Originals are kept byte-for-byte in `migration/source-media/ideology/*-source.png`
  (sha256 recorded against the supplied files) and are not served.
- `scripts/cutout-ideology-images.mjs` derives the served PNGs in `public/media/ideology/`:
  the two flat illustrations are cut out to transparency (edge flood fill, feathered
  alpha and despill, so background-coloured detail inside the drawing survives), and the
  ground shadow under the Empower figures is cleared with them.
- The Evaluate artwork is a photo composite: its yellow and blue rim light and contact
  shadows are baked into the pixels, so colour keying either left a coloured halo or ate
  the soft edges of the hands. It is passed through unchanged and framed on the page
  (`.lp-ideology__img--framed`). A flat-style illustration would key like the other two;
  the parameters are kept in the script, commented, for that swap.
- The owner also asked that the lead-practice heading run in a single typeface, so
  "Simulation Training" no longer switches to the italic serif accent face. This is
  scoped to that heading; every other section title keeps the site's two-face treatment.

## Home section removal and upright headings
- At the owner's instruction, the home page no longer renders `Core Solutions & Capabilities`, `The Linchpin Mindset`, or `The Value We Bring`. Their source copy remains in `src/content/home.ts` for provenance, but the three sections are absent from the route output.
- The owner subsequently removed the italic style effect from all headings. Shared `SplitTitle` accent phrases now inherit the surrounding heading's upright display face, weight, stretch, and spacing; rich-text accents outside headings retain their existing treatment.
- Local production verification covers the home page at desktop, tablet, and mobile and checks shared heading typography on all five main routes plus a service-detail route. Evidence is in `migration/evidence/heading-style-removal/`.

## Service footage and card cleanup
- At the owner's instruction, all seven full sections on `/services/` and all seven service-detail heroes use relevant existing local footage. A shared service-video component and viewport-aware native playback keep off-screen clips unloaded or paused and respect reduced motion.
- The Services overview card grid was removed because it duplicated the seven full service sections immediately below it. Capability and related-service diagrams remain on detail pages as supporting visuals.
- The Portfolio framework cards were template structures rather than confirmed published work. At the owner's instruction they and the now-redundant category filters were removed; the confirmed 35th National Games featured tour remains unchanged.
- Visualization & Tours and Real Estate Platforms share the only supplied local 3D/digital-twin clip relevant to both. This is an explicit media limitation, not a claim that the footage represents two separate projects.
- Local production evidence covers `/services/` at three viewports, every service detail route at three viewports (21/21 playback checks), and the cleaned Portfolio at three viewports. Reports are under `migration/evidence/services/video-activation-v2/` and `migration/evidence/portfolio/card-removal/`.

## Services sticky navigation removal
- At the owner's instruction, the numbered sticky navigation on `/services/` was removed after the duplicate overview cards had already been removed.
- All seven service fragment IDs remain available for direct links. The hero's `#content` scroll target now belongs to a neutral wrapper around the service sections, so removing the navigation did not break the scroll cue or replace the first service anchor.
- Desktop, tablet, and mobile production checks confirm the navigation and spy links are absent while all seven service sections and videos remain. Evidence is in `migration/evidence/services/nav-removal/`.

## Full-screen viewability audit and footer wordmark fix
- Audited all five public routes plus a service-detail route across 21 widths from 320px to
  2560px (126 route/width combinations), measuring page scroll, every element box against the
  viewport, and every text run's ink against its nearest clipping ancestor. No route scrolls
  horizontally at any width, before or after.
- One real defect: the giant footer wordmark was sized at `21vw` while its column is capped at
  `--max` (1360px). Past roughly 1512px the type kept growing and the column did not, so
  "Linchpin" overran its own `overflow:hidden` box by 75px and lost the right stem of the final
  `n` — on a 1600px or 1728px laptop the word read as "Linchpir". The clamp floor of `5rem`
  clipped it the same way below 390px.
- Fixed by making `.lp-footer__word` an inline-size container and sizing the type from the
  column: `calc(100cqw / 4.32)`. "Linchpin" in Archivo at `font-stretch: 125%` and
  `letter-spacing: -.06em` measures 4.27x its font size, so that divisor fills the column edge
  to edge with about 1% of slack for the 1px text stroke. The original `clamp()` is kept first
  in the declaration as the pre-container-query fallback. Verified 0px overflow at all 19
  measured widths.
- Second defect found while verifying: the same wordmark was invisible in the day theme, because
  `-webkit-text-stroke` was hard-coded to a near-white `rgba(238, 241, 246, .26)` on a light
  footer ground. It now uses `rgba(var(--fg-rgb), .26)` and follows the active theme.
- The audit also flags heading words inside `.lp-split__w` reveal masks and the marquee items.
  Both were checked directly and are not defects: glyph ink measures 0px past the mask for every
  heading word (the audit's ancestor walk compares a Range rect that includes the inter-word
  space), and the marquee is an intentional infinite ticker. Hero gradient blobs and CTA rings
  extend past the viewport inside overflow-hidden parents and never create page scroll.
- Evidence, scripts and before/after logs: `migration/evidence/responsive-viewability/`.

## Blue Mall added to the Portfolio
- At the owner's instruction the Portfolio now carries a second showcase: Blue Mall, mall
  security and operations through CCTV automation, below the 35th National Games tour.
- Source is the owner-supplied screencast of their live platform (44.4s, 1840x964, VP8). Every
  frame was reviewed before use: it is an in-app recording with no browser chrome, no URL bar
  and no desktop visible. The master is not committed; `scripts/make-bluemall-clip.mjs`
  re-derives the served clip from it.
- The whole take is kept rather than cut, because it is a product walkthrough — alert centre,
  single-camera review, executive dashboard, interactive floor plan. At CRF 26 and 1536px wide
  the full 44s is 1.2MB.
- The stage uses the clip's own aspect ratio with `object-fit: contain`, so no part of the
  dashboard UI is ever cropped at any width. On a 390px phone the stage is 349x183, so the
  dense UI is legible as a dashboard but its text is not readable — inherent to showing a
  desktop product on a phone, recorded here rather than worked around.
- Copy describes only what the walkthrough shows. No outcome figures, client metrics or
  delivery claims are made. See the open question in `docs/CONTENT-REVIEW.md`.
- Evidence: `migration/evidence/portfolio-blue-mall/` (five viewports, playback confirmed).

## Consultation CTA adopts the "Start Your Project" button
- At the owner's instruction, the primary button in the shared `ConsultationCta` changed from
  the `light` variant to `primary`, so "Book a Free Consultation" / "Let's Work Together" is now
  the same lime pill with a dark arrow disc as the header's "Start Your Project".
- This is one shared component, so the change lands on Home, About, Services, Portfolio and all
  seven service-detail pages at once. Verified lime `rgb(212, 223, 34)` on ink `rgb(5, 7, 12)`
  across all five routes in both themes.
- The `.lp-faq + .lp-cta` override that recoloured the old `light` button for the home page's
  paper ground is left in place for the remaining `light` buttons, and an equivalent hover
  treatment was added for `primary` on that ground.
- Evidence: `migration/evidence/cta-button-style/` (before and after, five routes, both themes).

## Homepage Real Estate showcase
- Added a matching lead-practice section below E-Learning, using two unique day/night portrait films and the existing service video runtime. See `migration/HOME-REAL-ESTATE-SHOWCASE.md` for scope and verification limitations.

## Stability, performance and SIMQO sprint (2026-12-14)
Full report: `migration/STABILITY-SPRINT.md`. SIMQO record: `migration/SIMQO-PRODUCT.md`.
- Mobile menu flicker, root cause: `.lp-nav` is `position: fixed` inside `.lp-header`, whose
  show/hide-on-scroll uses `transform`. A transformed ancestor is the containing block of a fixed
  descendant, so a tap while the header was sliding back in laid the "full-screen" panel out
  against the 150px header box for 17 (Chromium) to 73 (WebKit) frames before it snapped to the
  viewport. Fixed by settling the header (`.menu-open .lp-header {transform: none}` and removing
  `is-hidden` on open). Contributing: the panel's `backdrop-filter` re-blurred animated content
  under a 97%-opaque ground every frame (removed, visually identical); the panel vanished on the
  next frame when closed (visibility now waits for the clip-path); the hero canvas and blobs kept
  animating under the open menu (paused).
- Portfolio CTA, root cause: reveal content is hidden by CSS until an IntersectionObserver
  callback marks it in. The same-origin 3D tour iframe loaded eagerly (~20MB, WebGL) and shares
  the page's main thread, delaying that callback by seconds; and any exception during runtime
  start-up escaped `useEffect`, which made React unmount the whole page. Fixed: the tour loads on
  intent (20% on screen for 350ms); every runtime feature mounts in isolation; the mount is
  guarded (static content on failure); a head-script failsafe shows content if the runtime has not
  started 3s after `load`.
- Hero canvas: edges drawn in 48 alpha-bucketed paths instead of one stroke per edge; the loop
  stops when the hero is off screen, the tab is hidden or the menu covers it.
- Font CLS: Archivo, Instrument Sans and JetBrains Mono are now served from `/fonts/` (copied by
  `scripts/sync-fonts.mjs`) and the Latin files preloaded; service/product hero CLS 0.14 → 0.
- Blob `border-radius` morph and grain were measured and kept (no main-thread cost found).
- A debounce of the tour bridge's MutationObserver was tried and reverted: no measurable effect.
- Hero entrance trigger: the hero reveal used to wait for React hydration (~4.6s on throttled
  mobile, which made it the LCP). The head script now adds `hero-go` once the hero's last child is
  parsed. The CSS transitions and delays are unchanged, and it still animates (24–30 intermediate
  frames measured). Long-window mobile LCP: /services/ 6.1 → 3.1s, /portfolio/ 10.4 → 3.0s,
  /contact-us/ 5.6 → 3.2s. The remaining ~3s is the designed 1.16s intro delay plus parse time
  under 4x CPU.

## Mobile scroll smoothness and services video frame (2026-12-14)
Full record: `migration/SCROLL-SMOOTHNESS.md`.
- Compact-motion profile (`≤1024px or hover:none`): blob glow as radial gradients, no backdrop blur on
  glass cards, capped reveal stagger with early trigger. Desktop look and timing unchanged.
- Off-screen sections pause decorative CSS animations at all widths.
- Service video frames are 16:9 and the video fills them (was a square frame with an empty lower half).
