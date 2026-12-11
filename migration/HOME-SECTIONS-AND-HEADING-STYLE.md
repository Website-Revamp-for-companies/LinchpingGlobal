# Home section and heading-style correction

## Owner direction
- Remove these three sections from the home page: `Core Solutions & Capabilities`, `The Linchpin Mindset`, and `The Value We Bring`.
- Remove the italic style effect from all headings.

## Finding
- The three requested home blocks were consecutive native React sections in `HomeContent.tsx`.
- Heading accent phrases are marked in content with asterisks and rendered by the shared `SplitTitle` primitive as `.lp-accent` elements.
- The shared `.lp-accent` style switched those phrases to an italic serif face.

## Change
- Removed the solutions explorer, mindset/video, and value-pillar sections from the rendered home page.
- Removed their now-unused component imports, destructured values, and word-animation setup.
- Preserved the canonical content entries in `src/content/home.ts` as historical source copy; they are no longer rendered on `/`.
- Made `.lp-accent` inherit the surrounding `SplitTitle` heading font, style, weight, stretch, and spacing. Inline rich-text accents outside headings remain unchanged.
- Updated structural tests so the three home section wrappers must remain absent.

## Verification
- `npm test`: passed (4/4 test files).
- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js 16.5.0; all 14 static pages generated.
- Local production browser checks passed for `/`, `/about-us/`, `/services/`, `/portfolio/`, `/contact-us/`, and `/services/agentic-ai/`: every tested heading accent was upright and matched its parent heading font family and weight.
- Home checks passed at desktop 1440 x 1000, tablet 1024 x 768, and mobile 390 x 844: all three removed sections and headings were absent, FAQ followed the ideology section, and no horizontal overflow or page errors occurred.
- Browser report: `migration/evidence/heading-style-removal/report.json`.
- Screenshots:
  - `migration/evidence/heading-style-removal/home-desktop.png` (SHA-256 `9fe19777c64b4d9abdd465601882f3aa79ac2865a84a042bd8ffe5c2932c198d`)
  - `migration/evidence/heading-style-removal/home-tablet.png` (SHA-256 `46b0f96484b3d364cfa5274ee8440ff2096d02ed8a9c6f4b7b4bbb3c4e906870`)
  - `migration/evidence/heading-style-removal/home-mobile.png` (SHA-256 `c3060bdbe21785528fc9ddfb89c637da4822819df39e7c9b26281604d45cd9b3`)

## Blocker
- The supplied `.git` directory is empty, so Git status and the required local checkpoint commit are unavailable.

## Next action
- Owner visual review of the shortened home page and upright heading typography; continue only with the next approved correction.
