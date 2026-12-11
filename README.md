# Linchpin Global — independent Next.js migration (0.1)

A separate implementation from REA. This first milestone is a capture-driven Next.js parity baseline, not the final production website. It renders imported public HTML as React elements with original CSS, preserving source content without guessing. WordPress is not needed to serve imported routes. All original interactive behavior still needs verification and native replacement.

## Windows PowerShell

Run inside the extracted folder (separate from REA):

```powershell
node -v
npm.cmd install
npx.cmd playwright install chromium
npm.cmd test
npm.cmd run capture -- --page /
npm.cmd run dev
```

Open http://localhost:3000. In another terminal from the same directory:

```powershell
npm.cmd run compare -- --page /
```

Then import each remaining page, restarting the dev server if needed to detect a new static path:

```powershell
npm.cmd run capture -- --page /about-us/
npm.cmd run capture -- --page /services/
npm.cmd run capture -- --page /portfolio/
npm.cmd run capture -- --page /contact-us/
npm.cmd run build
```

`npm.cmd run capture` imports all known routes, and `npm.cmd run compare` compares all imported routes. A later capture run includes newly discovered routes. `--force` refreshes a snapshot; saved local assets are reused. Delete or explicitly review the asset manifest before forcing an asset refresh. Use `npm.cmd run typecheck` after Next.js has generated its environment types.

## Persistence and comparison

- `migration/progress.json`: route states and comparison report paths.
- `migration/snapshots/`: original content and styling transformed for local rendering.
- `migration/assets.json`: local asset mapping and failures (generated).
- `public/legacy-assets/`: downloaded assets (generated).
- `migration/evidence/`: raw source, script inventory, original and rebuilt screenshots and diff reports (generated, ignored by Git). Retain this folder locally; include when sending evidence to another agent, after reviewing for sensitive information.
- `migration/DECISIONS.md`: architectural tradeoffs and known gaps.

Legacy scripts are not run by the preview. Contact forms do not submit in the preview. Third-party embeds and assets may still contact their providers in a browser. The original site is read-only; the capture and comparison tools block non-read HTTP requests, but normal public GETs still contact the source. Never test real submissions. No remote deployment is configured.

## Status

Utility tests and JavaScript syntax checked in the authoring environment. No live HTML, CSS or media could be downloaded there because the domain could not resolve; dependency installation, Next build, screenshots and functional parity must be verified locally. This package contains code, not completed page snapshots. Do not mark imported pages as complete. See the decisions file for the remaining native implementation and visual parity tasks.

### All-pages checkpoint v0.4

All five routes have captured baselines. Do not recapture. Apply patch inside the existing project, then run `npm test`, `npm run typecheck`, `npm run build` (stop dev first), and start `npm run dev -- --port 3000`. Run `npm run verify:all` in another terminal; results are stored in `migration/evidence/site-verification-v04/report.json` and progress.json. Run `npm run audit:forms` to inventory visible live form fields without submissions. It writes `migration/evidence/form-audit/report.json`.

The 35th National Games tour is an external dependency. If you have the original complete static tour export (including index.html, scripts, panoramas, skins, video and audio), extract it into a separate trusted folder and run `npm run import:tour -- /absolute/path/to/export`. This copies it under public/35th_national_games_tour, without replacing an existing import. Restart Next.js or rebuild; the portfolio iframe then resolves to the local index.html. Verify all tour navigation and media manually and use network inspection to establish independence. If the tour requires server endpoints or absolute original URLs, additional adaptation is needed. Do not remove the original site until that verification and forms configuration are complete.
