# Home hero rebuilt to the supplied comp (2026-12-04)

Reference: REFERENCE-comp.png ("Linchpin Global Digital Twin Hero (1).png", supplied by the client).

## What changed

### 1. Clip order (client-specified)
real estate -> AI command wall -> agentic -> computer vision -> VR training.
A fifth clip was supplied mid-build and inserted at position 2:
"VR E Learning, AI war simulation social media hate speech blocking.mp4"
-> /media/hero/ai-command-wall.mp4 (encoded like the others: H.264 CRF 28, no audio,
faststart, 1280x720, + poster). It shows a three-panel operations wall: VR e-learning
and LMS metrics, an AI simulation world map, and automated content moderation.
The VR training clip stays last, as previously instructed.

### 2. The footage is no longer boxed
Previously a bordered, rounded 16:9 card. It now fills the right of the hero, runs off
the viewport edge, and sits behind the copy (`bleedMeta`, rendered outside the hero's
max-width track). Its edges are removed with `mask-image` + `mask-composite: intersect`
rather than painted over with a scrim, so the footage dissolves into whatever is behind
it — flat colour, the page's radial gradient, or the live network canvas.
(A scrim was tried first and left a visible vertical seam where the flat fill met the
gradient background; see the mask rules in public/linchpin-native.css.)

### 3. Text below the footage removed
The tab strip (labels + captions), the progress bars, the "Explore ..." links and the
"Live preview" badge are all gone. The reel is now just the stage and its clips; it
auto-advances and is no longer user-switchable.

### 4. Motion: slow, zoom, transitions
- playbackRate 0.72 on every clip.
- Ken Burns: 22s `lp-kenburns` push from scale 1.04 to 1.17 with a slight drift,
  restarted each time a clip becomes active.
- 1.4s opacity crossfade between clips; the outgoing clip keeps playing through the
  fade, then pauses and rewinds.
- Hold per clip = (duration / rate) - crossfade, i.e. ~12.5s for a 10s clip.
- Footage pauses when the hero scrolls out of view (IntersectionObserver) or the tab
  is hidden; still no autoplay under prefers-reduced-motion (poster only).

### 5. Type and copy, per the comp
- Headline now Poppins 600 (self-hosted, @fontsource/poppins 500+600) via a new
  `--f-hero` variable, replacing Archivo-expanded for this headline only.
- "the Big Picture." is now lime sans, not serif italic — the `.lp-accent` serif
  treatment is overridden inside the home hero only.
- Intro replaced with the comp's single paragraph listing all eight capabilities.
  The old rotating-word widget and the "USA-based technology company" hero line are
  gone from the hero; that sentence still appears elsewhere on the home page (asserted
  in tests/native-components.test.mjs).
- New capability strip beneath the hero: 8 icon + label items matching the comp
  (Agentic AI, AI Automation, Computer Vision, Image Processing, Remote Sensing,
  E-Learning Simulators, Large-Scale 3D Visualization, Proprietary Digital Solutions),
  each linking to its service page. Inline single-stroke SVG icons, no new assets.

### Scope notes / flagged for review
- The font change is scoped to the home hero headline. Every other heading on the site
  is still Archivo. Switching the whole site is a one-line change to `--f-display`;
  not done unprompted because the other headings are tuned to Archivo's width axis.
- The comp's paragraph reads "Computor Vision"; used the correct spelling.
- `PageHero` gained a `bleedMeta` flag so about/services/portfolio/service-detail heroes
  keep their existing in-grid meta layout — verified unchanged.
- Fixed a pre-existing duplicate-React-key warning in `Marquee` (the row is rendered
  twice and /about-us/ repeats an item); keys are now positional. Console is clean.

## Responsive
At <=1024 the hero stacks: copy, then the footage as a contained rounded band with a
top/bottom-only mask, then the strip (4 columns; 2 columns under 640).

## Verification
- typecheck passed; unit tests 17/17 (the home hero test was rewritten to the new
  contract: five clips in order, one eager src, posters and alt text on all, zero reel
  tabs/links, eight capability labels); `next build` passed.
- Browser, 40s observation: order and crossfade confirmed, playbackRate 0.72 on each,
  Ken Burns scale ramping 1.04->1.17 and resetting per clip, clips lazy-loading one
  ahead (2->5 loaded), zero console errors.
- Captured 1440 light and dark on all five clips, 1024, 820, 390, and reduced-motion.
- /, /about-us/, /services/, /portfolio/, /contact-us/, /services/agentic-ai/ all load
  with zero console errors.

## Gaps
- Clips are illustrative capability footage, not client deliverables.
- Hero media is now ~7 MB across five clips, loaded one ahead rather than all at once.
- No git repo here, so no commit checkpoint. Not pushed or deployed.

---

## Revision, same day: the command-wall clip, and stage sizing

### The problem
The hero stage was full-height and nearly square (~893x900 at 1440), while every clip is
16:9. `object-fit: cover` therefore cropped roughly 45% of each clip's width away. On the
scenic clips that passed unnoticed; on the command-wall clip, whose content sits in three
side-by-side panels, it left only the middle panel visible.

### Fix 1 — the stage now carries the clips' aspect
`.lp-reel__screen` is `aspect-ratio: 16 / 9`, centred in the hero, and the media area was
widened to `min(74vw, 1220px)` so the band still reads large. `cover` is now an exact fit:
no clip loses its edges. This fixes the cropping for all seven clips, not just one.

### Fix 2 — the command-wall clip is split into its panels (client's call)
Rather than shrink the whole three-panel frame, each panel is cropped out of the source and
plays as its own scene, in sequence, in slots 2-4. Crops are taken from the supplied clip
(see source-wall-panel-map.png for the coordinate grid):

| Scene | Crop (w:h:x:y) | Content |
|---|---|---|
| wall-vr-lms | 704:396:0:0 | learner in a VR headset + LMS module-complete dashboard |
| wall-simulation | 676:380:14:250 | information warfare analysis world map |
| wall-moderation | 564:318:716:150 | social feed with a post withheld as hate speech |

Encoded at CRF 23 (not 28) because they are upscaled in the stage. The uncropped
ai-command-wall.mp4 was removed.

A prompt-annotation band was also removed from the source before cropping: it read
"TOP-LEFT: … BOTTOM-LEFT: … RIGHT: …" across the top of the frame and drifted as the
camera pushed in, so a fixed crop of `1280:630:0:90` was needed to clear it at every
frame (verified at frames 0, 60, 120 and 239). It is a generation artifact, not content.

### Resulting order (7 scenes)
real estate -> VR learning & LMS -> simulation & information analysis -> automated AI
moderation -> agentic -> computer vision -> VR training. Full cycle ~90s; verified looping
back to the first clip.

### Re-verified
typecheck, 17/17 tests (order assertion updated to the seven clips), `next build` clean.
Browser over 100s: all seven in order with correct rate, zoom and crossfade, lazy-loading
one ahead, zero console errors. Captured all seven at 1440, plus 1024 / 820 / 390 and
reduced-motion. Hero media now ~6.3 MB across seven clips.
