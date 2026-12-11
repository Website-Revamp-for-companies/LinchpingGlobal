# Hero showreel — supplied video footage (2026-12-04)

User supplied four clips and asked for them in the hero section:
simualtion.mp4, realestate.mp4, "Agentic Agent.mp4", computer_vision.mp4 (all /home/user/Downloads).
All four: H.264, 1280x720, 24fps, exactly 10.0s, no audio track.

## Mapping (decided from the footage, frames inspected before wiring)
| Clip | Shows | Hero tab | Links to |
|---|---|---|---|
| simualtion.mp4 | First-person VR valve-repair training module, task progress HUD | VR Training Simulator | /services/e-learning-simulators/ |
| computer_vision.mp4 | Detection dashboard boxing people/vehicles/bus in a street scene | Computer Vision & Detection | /services/computer-vision-remote-sensing/ |
| Agentic Agent.mp4 | Voice-agent waveform + coding agent taking a task in a team workspace | Agentic AI & Voice Agents | /services/agentic-ai/ |
| realestate.mp4 | 3D digital twin of a tower, floor plans, interior walkthrough | Real Estate Digital Twins | /services/real-estate-solutions/ |

### Tab changes this forced (flagged for review)
The hero previously had four code-rendered scenes: VR / Satellite Detection / Voice Command
Center / Automated Coding. The supplied clips do not cover that same split:
- "Satellite Detection" renamed to "Computer Vision & Detection" — the clip is street-level
  object detection, not satellite imagery. Same service page.
- "Voice Command Center" and "Automated Coding" merged into "Agentic AI & Voice Agents",
  because the one Agentic Agent clip shows both halves.
- The freed slot became "Real Estate Digital Twins", an existing service (real-estate-solutions).
The retired code-rendered voice/code scenes are unchanged and still used in the bento grid.

## Encoding
H.264 high, CRF 28, no audio, +faststart, 1280x720, plus a first-frame JPG poster each.
Originals 24.7 MB total -> 5.9 MB served. Output in public/media/hero/.

## Behaviour
- Only the first clip ships a `src`; the others attach on first activation (`data-src`).
- Muted, loop, playsInline; only the active tab's clip plays, the rest pause and reset to 0.
- Tab rotation now uses each clip's own duration (10s) instead of the old fixed 8s, so a
  clip is never cut off; falls back to 8s if metadata is unavailable.
- Pointer over the screen pauses both the clip and the progress bar, as before.
- prefers-reduced-motion: no autoplay, poster frame shown (verified).

## Evidence
reel-tab1..4.png (1440 desktop, one per tab), reel-tablet.png (820), reel-mobile.png (390),
reel-reduced.png (reduced-motion poster state).

## Verification
- typecheck passed; unit tests 17/17; next build passed (all routes).
- Browser: lazy src attach, single-clip playback, reset-on-switch, 0 console errors,
  0 failed /media/hero/ requests. All four tab links return 200.
- Screen aspect changed 16/10.5 -> 16/9 (desktop) and 4/3.6 -> 16/9 (mobile) so the
  clips' HUD edges are not cropped.

## Gaps
- Clips are illustrative capability footage, not client deliverables; captions avoid metrics.
- No git repo here, so no commit checkpoint. Not pushed or deployed.
