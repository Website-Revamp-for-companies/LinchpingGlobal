# Approved Linchpin logo update

## Source evidence
- Owner-specified source: `/home/user/Linchpin/Website_revamping/public/media/logo.webp`
- Format and canvas: animated WebP, 440 x 135
- Source SHA-256: `42f92c22fbbb98c61ea61e8c4cf9aa6dd1b607135ff2f1fb5de7417327350665`

## Change
- Copied the source byte-for-byte to `public/media/logo.webp`.
- Replaced the constructed SVG mark and text in the shared `Logo` component with the approved image.
- Preserved the approved accessible label: `Linchpin Global — Envision | Empower | Evaluate`.
- Applied intrinsic dimensions and proportional responsive sizing for the shared header and footer placements.

## Verification
- Asset hash equality: passed.
- Shared structural coverage now requires the approved image in both header and footer on every imported route.
- `npm test`: passed (4/4 test files).
- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js 16.5.0; all 14 static pages generated.
- Desktop browser check at 1440 x 900: both instances loaded at 440 x 135 intrinsic size; header rendered at 132 x 40.5 and footer at 200 x 61.36 without viewport overflow.
- Tablet browser check at 1024 x 768: both instances loaded at 440 x 135 intrinsic size; header rendered at 132 x 40.5 and footer at 200 x 61.36 without viewport overflow.
- Mobile browser check at 390 x 844: both instances loaded at 440 x 135 intrinsic size; header rendered at 116 x 35.58 and footer at 200 x 61.36 without viewport overflow.
- Screenshots:
  - `migration/evidence/logo-update/home-desktop.png` (SHA-256 `9e376b482fe5918e67480e25df07b535baa2c8f782754266cb2d14c5e734f406`)
  - `migration/evidence/logo-update/home-tablet.png` (SHA-256 `24fa2066bb4fa965377846eb644daa03d342dc4c2ef86262222a05994ef4bcdf`)
  - `migration/evidence/logo-update/home-mobile.png` (SHA-256 `52e8662f23575846cec3b17bad65b46fdf5dba6438eeafd158b0acaf65a52e03`)

## Blocker
- The supplied `.git` directory is empty, so the required local checkpoint commit remains unavailable.

## Next action
- Continue only with the next owner-approved correction.
