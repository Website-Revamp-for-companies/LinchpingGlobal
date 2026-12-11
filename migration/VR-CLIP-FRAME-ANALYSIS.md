# "Our Lead Practice" section clip — source frame analysis

**Source video:** "VR Training for Pharmaceutical Manufacturing | SIMQO 3D Simulation"
(Linchpin Global's own channel, YouTube id `oq4yDEmn1TY`, duration 109 s, 16:9).

**Client direction:** use this footage in the home page *Our Lead Practice —
E-Learning, VR & Simulation Training* section; **do not show SIMQO branding**; show
**mainly the person wearing the VR headset**.

## Evidence

Every frame of the master was reviewed at ~1 fps from YouTube's storyboard sheets
(320×180). Contact sheets with second labels:

- `migration/evidence/vr-clip-frames/frames-000-039s.png`
- `migration/evidence/vr-clip-frames/frames-039-078s.png`
- `migration/evidence/vr-clip-frames/frames-078-106s.png`

## Shot map

| Time | Content | Use |
|---|---|---|
| 00.0–08.8 s | Real cleanroom operators in gowns at a bioreactor; captions "PRECISION IS NOT OPTIONAL", "CRITICAL PROCEDURES" | no |
| 09.8–14.0 s | SIMQO wordmark + astronaut mascot title card | **excluded (SIMQO branding)** |
| 14.5–15.4 s | Linchpin Global logo card, capsule transition | no |
| **16.20–18.80 s** | **Learner in a VR headset holding controllers, standing in a lab** | **the clip** |
| 15.85–16.20 s | red capsule graphic still wiping across frame | trimmed off the head |
| 16.05–18.52 s | caption overlay "SIMULATE QUALITY OPERATIONS" over that shot | **kept** (client's call) |
| 18.82 s | orange checklist/pen graphic wipes in | trimmed off the tail |
| 19.6–60.0 s | In-headset POV: airlock, hand washing, gowning, granulation room, "Training complete" | no |
| 60.0–97.0 s | LMS dashboard with SIMQO mascot, "ASSIGN / ASSESS / TRACK PROGRESS", PwC stats, case-study cards | **excluded (SIMQO branding)** |
| 97.2–106 s | SIMQO and Linchpin outro logos | **excluded** |

## Branding notes

- A small **`simqo` watermark sits in the bottom-left corner of every live frame**;
  a faint `Linchpin` mark sits top-left. The build script crops the bottom 10 % of
  the frame (removing the SIMQO watermark) and re-frames the result to 16:9. The
  Linchpin mark is kept.
- The only usable VR-headset-person footage in the master is the ~3.9 s window at
  15.4 s. The build script plays it forward then reversed so it loops as ~7.8 s of
  continuous motion in the section's device frame.
- If the "SIMULATE QUALITY OPERATIONS" caption is unwanted, the usable window
  narrows to ~15.4–16.6 s; that call needs the full-resolution master to judge.

## Build

```
node scripts/make-training-clip.mjs <master.mp4> [startSec] [durSec]
```
writes `public/media/training/vr-headset-session.mp4` + `.jpg` poster.

## Result (built and verified)

> **Updated after the client's review:** the clip now runs almost the whole film
> (61.9 s) rather than the 2.6 s headset shot alone, and the section was restructured.
> The windows, the crop and the no-SIMQO rule below still hold; the segment list and
> the layout notes are the current ones.

- Master pulled at 1920x1080 (yt-dlp, 1080p VP9 + Opus) to a scratch dir; not committed.
- `node scripts/make-training-clip.mjs <master>` →
  `public/media/training/vr-headset-session.mp4` (1152x586, 61.9 s, 3.5 MB, silent) and
  `vr-headset-session.jpg` poster. Four windows, cross-faded 0.35 s, in this order:
  16.20-18.80 (the learner in the headset, opens the clip), 19.30-61.60 (in-headset POV
  through to "Training complete"), 88.00-97.60 (GMP panel, IBC load, mixing) and
  0.20-8.60 (the real cleanroom operators). Everything carrying SIMQO branding is cut:
  the title card, the mascot (which leaves frame at 87.8 s), the LMS dashboard, the
  case-study cards and the outro logos. Checked frame by frame on the built file.
- Crop keeps the top 976 of 1080 lines: the `simqo` watermark (y 976-1060) is gone,
  the caption glyphs (ending y 975) and the Linchpin mark (top-left) are intact.
  Verified by sampling the built clip frame by frame — no SIMQO mark in any frame.
- Section restructured to the client's reference layout: a headline row (eyebrow with a
  hairline rule, title left, intro against a vertical rule on the right), then two
  columns — the clip, a sector strip and the CTA button on the left; three stage cards
  (icon tile, ENVISION/EMPOWER/EVALUATE chip, title, text, arrow link) and a row of four
  sector cards on the right. Markup in `HomeContent.tsx`, icons from the new `Glyph` set
  in `ContentPrimitives.tsx`, `icon`/`short` keys added to `content/home.ts`.
- The section runs wider and tighter than the page default: `max-width: min(1600px, 100%)`
  with `clamp(16px, 3vw, 48px)` side padding, `clamp(28px, 3.4vw, 52px)` top and bottom,
  and the marquee above / bento below pulled in so the band does not float in whitespace.
- `.lp-device__video` carries `aspect-ratio: 1280 / 650`, so the frame matches the clip
  and the burnt-in caption is never cropped.

### Evidence

`migration/evidence/home/training-vr-clip/` — `training-{desktop,tablet,mobile}.png`
(section in context), `clip-{desktop,tablet,mobile}.png` (the frame itself) and
`report.json`. Captured against `next start` on localhost at 1440x900, 900x1000 and
390x844 with reduced motion forced (the project's convention for deterministic shots).
In all three the video reports `paused: false`, `videoWidth 1280 x 651`, and the page
logs no errors. `npm run typecheck` and `npm run build` pass.

### Open points

- The clip carries the master's "SIMULATE QUALITY OPERATIONS" caption. If that should
  go, rebuild with `node scripts/make-training-clip.mjs <master> 18.55 0.25` (the only
  caption-free part of the shot) or re-export the shot clean from the project files.
- The repository is not a git checkout here, so no local commit checkpoint was made.
