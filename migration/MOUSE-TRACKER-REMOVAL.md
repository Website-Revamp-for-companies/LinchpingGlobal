# Mouse tracker removal

## Finding
- The shared native renderer added a decorative `.lp-cursor` element to every route.
- `mountNativeInteractions` attached global pointer listeners and a continuous animation frame to move that element.
- Tracker-only styles included dark/light theme variants and hover expansion.

## Change
- Removed the shared tracker element, its tracker-only listener/animation code and all `.lp-cursor` CSS.
- Preserved the native browser cursor and the separate spotlight, tilt, magnetic-button and ecosystem-canvas interactions.

## Verification
- Source scan: no `.lp-cursor`, `has-cursor` or tracker hover/out classes remain in runtime source or maintained CSS.
- Structural regression coverage now asserts that the tracker is absent on every imported route.
- `npm test`: passed (4/4 test files).
- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js 16.5.0; all 14 static pages generated.
- Desktop browser check at 1440 x 900 after pointer movement: `cursorElements: 0`, `cursorRootClass: 0`.
- Screenshot: `migration/evidence/mouse-tracker-removal/home-desktop.png` (SHA-256 `0d04a59cbf634ad02b91d329a26877631ef6731b95939226aa527e265174466b`).
- Tablet/mobile screenshots were not refreshed because the removed tracker was fine-pointer-only and never activated at touch viewports; existing responsive evidence remains applicable.

## Blocker
- The supplied `.git` directory is empty in this workspace, so Git status and the required local checkpoint commit are unavailable.

## Next action
- Review the site with the standard browser cursor, then continue only with the next owner-approved correction.
