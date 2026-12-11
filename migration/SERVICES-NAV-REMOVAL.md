# Services sticky navigation removal

## Owner direction
- Remove the numbered sticky Services navigation from `/services/`.

## Change
- Removed the complete `.lp-svcnav` navigation and all seven `data-spy-link` anchors.
- Preserved all seven full service sections, service videos, and service-specific fragment IDs.
- Moved the shared `#content` target to a neutral wrapper so the hero scroll cue still works without replacing any service fragment ID.
- Added structural regression coverage requiring the navigation to remain absent and the `#content` target to remain unique.

## Verification
- `npm test`: passed (4/4 test files).
- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js 16.5.0; all 14 static pages generated.
- Local production checks passed at desktop 1440 x 1000, tablet 1024 x 768, and mobile 390 x 844: zero `.lp-svcnav` elements, zero spy links, one `#content` target, seven service sections, seven videos, all service IDs present, working hero scroll hash, no horizontal overflow, and no page errors.
- Report: `migration/evidence/services/nav-removal/report.json`.
- Screenshots:
  - desktop SHA-256 `0c9059ec3dbabb9c45f7b56c9ea5d573c41f82887eb6614b81f3d023cd3fd79a`
  - tablet SHA-256 `4d592ed588844cdb941b7d23002d0644349a645c65af9c16c9ab1d36df61f095`
  - mobile SHA-256 `2ebfa2fa7f1ebccbcd916ace1727ddf4cef7b99b90785f9406efbdbab34f6694`

## Blocker
- The supplied `.git` directory is empty, so Git status and the required local checkpoint commit are unavailable.

## Next action
- Owner review of the Services page without the numbered sticky navigation; continue only with the next approved correction.
