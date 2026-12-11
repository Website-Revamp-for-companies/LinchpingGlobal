# Service videos and redundant-card cleanup

## Owner direction
- Activate relevant videos on the main Services page and service subpages.
- Remove redundant cards on Services and Portfolio.

## Finding
- Seven local service-relevant clips or clip variants already existed with matching posters; no new or external media was required.
- `/services/` repeated every service in an overview card grid and again in full service sections.
- `/portfolio/` contained one confirmed featured project plus five framework cards that were explicitly templates rather than approved published case studies. Its category filters were redundant after those cards were removed.

## Change
- Added a typed media mapping for all seven services and a shared `ServiceVideo` component.
- Replaced the code-rendered visual in every full `/services/` section with its mapped local footage.
- Replaced the hero visual on all seven `/services/<slug>/` routes with the corresponding footage.
- Added native viewport-aware playback: service footage loads and plays near the viewport, pauses off screen or in a hidden tab, and respects reduced-motion preferences.
- Removed the duplicate Services overview card grid.
- Removed the Portfolio framework card grid and single-project category filters while preserving the confirmed 35th National Games featured tour and launch control.
- Preserved supporting service diagrams in capability and related-service cards on detail pages.

## Media mapping
- E-Learning & VR Simulators: `media/training/vr-headset-session.mp4`
- AI Automation & Voice: `media/automation/voice-command.mp4`
- Agentic AI & Coding Agents: `media/automation/coding-agents.mp4`
- Vision & Remote Sensing: `media/hero/computer-vision-detection.mp4`
- Visualization & Tours: `media/hero/real-estate-digital-twin.mp4`
- Real Estate Platforms: `media/hero/real-estate-digital-twin.mp4`
- Public Sector & Healthcare: `media/hero/wall-simulation.mp4`

The visualization and real-estate services share the only supplied local 3D/digital-twin footage relevant to both. No unverified portfolio media was invented.

## Verification
- `npm test`: passed (4/4 test files).
- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js 16.5.0; all 14 static pages generated.
- `/services/`: 7/7 videos decoded and advanced in time at desktop 1440 x 1000, tablet 1024 x 768, and mobile 390 x 844; duplicate overview cards were absent and no horizontal overflow or page errors occurred.
- Service subpages: 21/21 route/viewport playback checks passed across all seven detail routes and all three viewports.
- `/portfolio/`: desktop/tablet/mobile checks found one featured showcase, zero framework cards, zero category filters, zero auto-loaded iframes, and the preserved `Launch Interactive 3D Tour` control.
- Reports:
  - `migration/evidence/services/video-activation-v2/report.json`
  - `migration/evidence/portfolio/card-removal/report.json`
- Representative Services screenshots:
  - desktop SHA-256 `849a825527f0a3fa59d2fb12f049d959aa3d13b11305b0c244d315f047241d22`
  - tablet SHA-256 `58f1823a54798a24198efd303f59d8ace6d8a9ed43b4485ea83c3cc0e30c9893`
  - mobile SHA-256 `6cd91fafc2b373d0c9950c533207052efe6edd3767d0a5e8da6240710a499e65`
- Representative Portfolio screenshots:
  - desktop SHA-256 `8c72658999a577656f8a0ada1f9d1280302146898203d1635300dfa7b6bd1eb5`
  - tablet SHA-256 `a7bb2f8066cc9b1ae12bad5ad26c19289b4470f3f3b7e7629dca200f23909572`
  - mobile SHA-256 `57bf653635993544af86d022e2890f19c314370ca3c92608c479d18559ab9245`

## Blocker
- The supplied `.git` directory is empty, so Git status and the required local checkpoint commit are unavailable.

## Next action
- Owner review of the service-to-video mapping, especially the shared 3D/digital-twin footage for Visualization and Real Estate; continue only with the next approved correction.
