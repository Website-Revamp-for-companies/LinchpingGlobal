# Content review and owner confirmations

Updated: 2026-12-04

The modernization faithfully implements the supplied content master, but the items below need business-owner confirmation before production release.

## Claims requiring confirmation

- `313+ Projects Delivered Worldwide`
- `1.2M+ Users Engaged With Our Digital Experiences`
- Global delivery across private and public sectors, and clients across the globe
- The ability to launch focused assets in `48–72 hours`
- ROI, conversion, retention, operational-hours-saved and other measurable outcome language
- Public-sector and healthcare positioning, including government and civic-infrastructure capabilities
- 35th National Games project descriptions and any implied scope, ownership or outcome beyond the existence of the supplied tour
- Statements describing proprietary global real-estate platforms, multi-agent production systems and broad end-to-end delivery capabilities

These statements are present because they are in `WEBSITE-CONTENT-MASTER.md`; local implementation does not independently validate them.

## Contact and channel confirmations

- Verify that `hello@linchpinglobal.net` exists and can receive mail before switching from `linchpinglobal.dev@gmail.com`.
- Supply official LinkedIn, Behance, Instagram, X and YouTube profile URLs. Labels are currently non-clickable to avoid fabricated destinations.
- Confirm whether both published phone numbers are current and which should be treated as WhatsApp-capable.
- Confirm newsletter provider, list, consent copy, privacy link, double-opt-in rules and success/error behavior.
- Confirm contact-form fields, recipient, privacy/consent language, retention rules, spam protection and response expectations.

## Deferred content/product work

- Dedicated service-detail routes and their unique copy, media, metadata and CTAs
- Portfolio filtering, click-to-launch presentation, additional case studies and verified project outcomes
- Configured newsletter subscription
- Configured contact form
- Full interactive verification of the owner-supplied 35th National Games tour, including every scene, hotspot, audio/video asset, control and network dependency

## Blue Mall showcase — open items for the owner

- **Confirm the client is named publicly.** The Portfolio now names "Blue Mall" as a client.
  Confirm this is contractually and commercially cleared before the site goes live.
- **Personal data visible in the footage.** The supplied walkthrough shows, in the live alert
  ticker and on alert cards, a named individual ("Roof door: Saeed Akhtar entry authorized
  against WO") and a vehicle plate ("LEB-4471"). If those are real people and vehicles rather
  than demo records, they should not be published on a public marketing page. Confirm the data
  is synthetic, or supply a recording with it replaced, before release.
- **On-screen values are not verified outcomes.** The clip shows figures inside the product UI
  (camera health 41/42, 43/48 staff on duty, 73% parking occupancy, 92% SLA compliance and so
  on). None of these are repeated as copy, and no outcome or result is claimed anywhere in the
  section. If any of them are to be presented as client results, they need owner confirmation
  first.
- **Phone legibility.** The stage preserves the clip's aspect ratio and never crops the UI, but
  on a ~390px phone the dashboard text is too small to read. If the detail matters on mobile, a
  cropped vertical cut or a few still frames of the key screens would serve better than the
  full walkthrough.

## Release gate

Before production deployment, review this file with the business owner, resolve or soften unsupported claims, verify all public destinations and run the production-target build and browser suite. No deployment or source-site mutation was performed in this milestone.
