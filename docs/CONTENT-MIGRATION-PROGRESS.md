# Content modernization progress

Updated: 2026-12-04

## Scope completed

The approved content master has been implemented across the shared site shell and all five public routes:

- Global header, navigation, footer, consultation banner, newsletter presentation, contact details and WhatsApp label
- Home (`/`)
- About Us (`/about-us/`)
- Services (`/services/`)
- Portfolio (`/portfolio/`)
- Contact Us (`/contact-us/`)

Content is held in typed modules under `src/content/` and rendered by maintainable React components. The migration preserves the original Linchpin logo, blue/lime palette, DM Sans typography, split-hero language, original page media, home video, portfolio imagery and local virtual-tour entry point. It does not copy the REA implementation.

## Route status

| Route | Modernized content | Responsive evidence | Functional evidence | Notes |
| --- | --- | --- | --- | --- |
| `/` | Complete | Desktop, tablet and mobile passed | Navigation, menu, CTAs, four static metrics and eight FAQs checked | Commercial claims require owner confirmation |
| `/about-us/` | Complete | Desktop, tablet and mobile passed | Navigation, menu and route content checked | Project/user/global claims require owner confirmation |
| `/services/` | Complete | Desktop, tablet and mobile passed | Six service sections and in-page service anchors checked | Dedicated service-detail routes are deferred |
| `/portfolio/` | Complete for confirmed project | Desktop, tablet and mobile passed | Local tour entry URL checked | Full tour hotspots, scenes and audio/video remain pending interactive verification |
| `/contact-us/` | Complete | Desktop, tablet and mobile passed | Mail and WhatsApp actions checked; no unconfigured form rendered | Contact form and delivery integration are deferred |

## Verification

- `npm test`: passed, 4 tests
- `npm run typecheck`: passed
- `npm run build`: passed; all five routes generated successfully
- `npm run verify:all -- content-v3`: passed all 15 route/viewport combinations
- Evidence: `migration/evidence/site-verification-content-v3/report.json`
- Screenshots: initial and full-page desktop, tablet and mobile captures under `migration/evidence/site-verification-content-v3/`
- Browser checks include one expected H1, navigation/menu behavior, content counts, local tour URL, no horizontal overflow, no page errors and no unconfigured contact form.

The portfolio verification confirms that the page points to `/35th_national_games_tour/index.html`. It does not establish that every scene, hotspot, media control or offline dependency in the owner-supplied 3DVista export works. That export remains local and uncommitted.

## Implementation groups

- Shared architecture: `src/content/site.ts`, shared content primitives, header, footer, WhatsApp widget, SEO metadata and native menu behavior
- Page content: route-specific typed content modules and five native React page components
- Presentation: responsive rules in `public/linchpin-native.css`
- Verification: content-aware component tests and full-site browser verification
- Build compatibility: disabled the experimental detached TypeScript CLI checker in Next.js because its output cannot be parsed in this managed environment; direct TypeScript checking remains mandatory and passes

## Remaining actions

1. Owner confirms or revises the commercial claims listed in `CONTENT-REVIEW.md`.
2. Owner verifies `hello@linchpinglobal.net` before it replaces the current working Gmail address.
3. Owner supplies confirmed social-profile URLs and newsletter/contact delivery requirements.
4. Perform a dedicated interactive audit of the owner-supplied virtual tour.
5. Implement dedicated service routes, portfolio filters/case-study expansion and a contact form only after their content and integrations are approved.

No production site was changed. Nothing was pushed or deployed.
