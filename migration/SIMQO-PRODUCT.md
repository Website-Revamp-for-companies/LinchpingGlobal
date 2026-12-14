# SIMQO product integration (December 2026)

## Scope
- New routes: `/products/` (index) and `/products/simqo/` (product page). Native-only, built
  like the service-detail routes (no WordPress capture exists; document metadata reuses the
  `/services/` capture, with route-specific title, description, canonical and OG tags from
  `src/content/site.ts`).
- Navbar: `Products` added between Services and Portfolio, with a compact dropdown that reuses
  the Services mega-menu styling (one SIMQO feature card + "All products"). Mobile menu and the
  footer "Explore" list pick it up from `siteContent.nav`.
- Home: `SimqoShowcase` placed directly after the "Our Lead Practice" simulation section.
  The lead-practice section itself is unchanged.

## Sources (and only these)
1. The product brief: SIMQO = Simulation + Quality Operations; proprietary Linchpin Global
   product; immersive 3D industrial simulation and VR training; pharmaceutical manufacturing
   as the flagship application.
2. Linchpin Global's own SIMQO film, YouTube `oq4yDEmn1TY` ("VR Training for Pharmaceutical
   Manufacturing | SIMQO 3D Simulation"). Frame map: `migration/VR-CLIP-FRAME-ANALYSIS.md`,
   contact sheets in `migration/evidence/vr-clip-frames/`.
   Used from the film: the tagline "Practice. Prove. Progress.", captions (Precision is not
   optional, Critical procedures, Learn safely, Build confidence, Simulate quality operations),
   the procedure shown (airlock, hand washing, gowning, hallway to the granulation room,
   "Load the IBC" at the RMG panel, "Please stand clear", "Start mixing", "+10" feedback,
   "Training complete" with a saved score) and the LMS screens (Assign, Assess, Track
   progress, Skill gaps, AI support).

## Deliberately excluded
- The film's PwC statistics (275%, 4x): third-party research, not SIMQO results.
- The case-study cards naming Global Pharma × Immerse and Fresenius Kabi: other organisations'
  studies, not SIMQO clients.
- The "Built for GMP environments" panel citing FDA 21 CFR Part 11 / EU GMP Annex 1: not
  presented as certifications or compliance claims. The page describes GMP cleanroom
  procedures as training subject matter only.
- No outcome figures, client names, or platform claims (e.g. web/desktop delivery) that the
  film does not show.

## Assets
- `public/media/simqo/simqo-film-{640,1280}.{jpg,webp}`: the film's official YouTube
  thumbnail (SIMQO wordmark, tagline), self-hosted so no request to YouTube happens before
  the visitor presses play. Derived from `i.ytimg.com/vi/oq4yDEmn1TY/maxresdefault.jpg`.
- Product-page hero footage reuses `public/media/training/vr-headset-session.mp4` (cut from
  the same film, already on the site).

## Prior owner direction, reconciled
The earlier instruction "no SIMQO branding" applied to the home lead-practice clip. That clip
is untouched. SIMQO branding now appears only on the new product surfaces, at the explicit
request of the product brief.

## Case-study video
`YouTubeFacade`: a plain link to the YouTube watch page with a self-hosted poster (works
without JavaScript). On click it swaps in a `youtube-nocookie.com` embed with autoplay;
hover/focus/touch preconnects. Nothing from YouTube loads during initial render (verified by
the QA run: no iframe before click, correct embed after click).

## Open questions for the owner
- Confirm copy wording on `/products/simqo/` (all in `src/content/products.ts`).
- "Request a Demo" routes to `/contact-us/#contact`. The contact form has no "SIMQO" interest
  option; add one if demo requests should be tagged.
- A dedicated SIMQO logo file (SVG) would be preferable to relying on the thumbnail.
