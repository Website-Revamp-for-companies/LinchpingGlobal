# Linchpin Global — Redesign (December 2026)

The five native routes keep the existing Next.js structure (pages router, `src/content/*` content modules,
`src/components/site/*` components, `public/linchpin-native.css`, `src/lib/native-interactions.mjs`).
All text now comes from `docs/WEBSITE-CONTENT-MASTER.md` (December 2026).

## Run
```
npm install
npm run dev            # http://localhost:3000
npm test               # structure + interaction unit tests
npm run build          # production build
STATIC_EXPORT=1 npm run build   # fully static site in out/ (any static host)
```

## What changed
| Area | Files |
|---|---|
| Content (from the .md) | `src/content/site.ts`, `home.ts`, `about.ts`, `services.ts`, `portfolio.ts`, `contact.ts` |
| Design system + all motion CSS | `public/linchpin-native.css` |
| Hero "living AI ecosystem" (3D point networks per page: sphere, helix, torus, terrain, orbit) | `src/lib/ecosystem.mjs` |
| Behaviour: reveals, scroll-driven storytelling, service explorer, scroll-spy, menu, filters, tour launcher and forms | `src/lib/native-interactions.mjs` |
| Seven animated service scenes + ideology stage | `src/components/site/ServiceVisual.tsx` |
| Page sections | `HomeContent.tsx`, `AboutContent.tsx`, `ServicesContent.tsx`, `PortfolioContent.tsx`, `ContactContent.tsx` |
| Shared primitives (split headings, buttons, hero, CTA, marquee, logo mark) | `ContentPrimitives.tsx` |
| Header / footer / WhatsApp | `SiteHeader.tsx`, `SiteFooter.tsx`, `WhatsAppWidget.tsx` |
| Fonts (self-hosted, no CDN) | `src/pages/_app.tsx` via `@fontsource` packages |
| Native routes no longer load captured WordPress CSS | `src/pages/[[...slug]].tsx` |

Typefaces: Archivo (expanded) for display, Instrument Serif italic for accent phrases (marked with `*asterisks*`
in content titles), Instrument Sans for body, JetBrains Mono for system labels. Brand colours: Linchpin lime `#d4df22`
and brand blue `#0f4c8a` on a night-ink ground.

All motion respects `prefers-reduced-motion`. Metrics are static HTML (fixes the old `0+` counter bug); the
scramble effect only animates text that is already correct in the markup.

## Open items for the owner
- **Social links**: add profile URLs in `src/content/site.ts` → `social` (they render as plain labels until then).
- **Contact + newsletter forms** have no backend endpoint yet. Submitting opens a pre-filled email to
  `hello@linchpinglobal.net`. Swap `composeMailto` for a real API call when an endpoint exists.
- **Email**: the site now shows `hello@linchpinglobal.net` (gmail kept as backup) — make sure that mailbox exists.
- **Portfolio**: the five "Case Study Framework" cards come from the template slots in the content master.
  Replace them with published case studies (with real metrics) as they are approved.
- **Service sub-pages**: `/services/<slug>/` from the sitemap are currently anchors on `/services/` using the same slugs.
- **35th National Games tour** now loads only when the visitor clicks "Launch Interactive 3D Tour".
- `tests/native-components.test.mjs` was updated to the redesigned structure; capture hashes are still verified.

## v2 (4 Dec 2026) — light/dark, glass, showreel, service pages
- **Themes**: light and dark with a toggle in the header; follows the system setting until the visitor picks one
  (saved in `localStorage` as `lp-theme`). Theme is applied before first paint (`src/pages/_document.tsx`).
  Tokens live at the top of `public/linchpin-native.css`. "Screens" (live scenes, visuals, video) stay dark in both themes.
- **Glass + morphing shapes**: `.lp-glass` surfaces, animated morphing background blobs (`.lp-blobs`).
- **Navigation**: floating glass bar, sliding hover highlight, Services mega menu, full-screen mobile menu with service shortcuts.
- **Hero**: company introduction plus a four-scene live showreel (VR training simulator, satellite detection,
  voice command center, automated coding) — all drawn in code by `src/lib/scenes.mjs`, no video files.
  These are illustrative interfaces, not client footage.
- **E-Learning, VR & Simulation** now leads: first in every list, a dedicated home section, and "Lead practice" badges.
- **Home**: training spotlight, "Operations on Autopilot" bento grid (voice, coding agents, satellite, agents, documents).
- **Service pages**: `/services/<slug>/` for all seven services (`src/components/site/ServiceDetail.tsx`), generated from
  `src/content/services.ts`; `/services/` gained an overview grid linking to each page.
- **Content additions not in the content master** (marked `ADDED` in `services.ts`): Voice-Based Command Center
  (AI Automation) and Automated Coding Agents (Agentic AI). Service taglines, "Built for" audiences and the
  training-sector blurbs were also written for the new layout — review before launch.
