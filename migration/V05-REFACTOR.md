# v0.5 — Native JSX refactoring checkpoint

The owner deferred detailed virtual tour verification. Leave the imported tour unchanged and do not recapture it. Previous v0.4 results: all 15 page/viewport shared-control suites passed. Forms were absent. Local iframe path was verified, not scene behavior. The dynamic tour comparison remains unresolved.

## Implemented
- Five page content modules, 21 named top-level sections, shared SiteHeader, SiteFooter and WhatsAppWidget. Route-dependent active menu and tour URL preserved.
- Default renderer uses JSX instead of runtime HTML body parsing; captured body is not serialized in page props. Head styles and metadata still come from captured snapshots. Original CSS/Elementor class names and existing local behavior adapter remain to preserve appearance.
- `LINCHPIN_RENDERER=snapshot` before starting dev/build restores the previous snapshot renderer without reverting any files. Existing unconverted routes also use the snapshot renderer.
- Original capture files, progress.json, tour, and screenshots are not included in this patch and are not overwritten. `NATIVE-V05.json` records source hashes, structural hashes and original section IDs.
- All-page verification defaults to a new v05 report and checks that native rendering is active and that the captured body is absent from page props. Existing v04 evidence is retained.

## Verification
In authoring environment: source element trees checked for all five routes against original captures, including element types, attribute values (normalized CSS/React names and JSON key order), and nonblank text. TSX transpilation and structural regression tests pass; actual React hydration, Next typecheck/build and browser parity remain unverified. The structural test ignores whitespace-only text nodes and does not simulate React DOM, CSS layout or JavaScript behavior.

## Next steps
Stop dev, save a Git checkpoint excluding the large tour directory, apply the v05 patch, `npm test`, `npm run typecheck`, `npm run build`. Start `npm run dev -- --port 3000` and execute `npm run verify:all`. Review `migration/evidence/site-verification-v05/report.json`. For a regression, launch with `LINCHPIN_RENDERER=snapshot npm run dev -- --port 3000`. Use a fresh label `comparison-v05` for visual comparisons. Do not mark refactoring visually verified until local checks pass.

Remaining: forms need original field/submission requirements; progressively simplify legacy CSS and DOM-based adapter into reusable native styling and declarative interactions after visual validation. Final hero/animation refinements and production deployment are pending. No live changes or deployments.
