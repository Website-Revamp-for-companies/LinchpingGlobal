# Content modernization decisions

Updated: 2026-12-04

## Content and information architecture

- `docs/WEBSITE-CONTENT-MASTER.md` is the editorial source for the modernization.
- Public navigation remains limited to the five confirmed routes. Proposed service-detail routes were not fabricated; service CTAs currently target stable sections on `/services/`.
- The portfolio contains only the confirmed 35th National Games project. No additional clients, projects, filters or case studies were invented.
- Exact content and repeating structures live in typed modules under `src/content/`, separate from presentation components.

## Identity and presentation

- Preserve the original logo, original media, DM Sans typography and blue/lime visual identity.
- Keep the established split-hero composition while replacing WordPress/Elementor markup with maintainable React and custom CSS.
- Present impact metrics as static HTML so they do not depend on legacy counter JavaScript.
- Use the responsive menu through 1100px so the complete navigation does not collide at tablet and narrower desktop widths.
- Treat the work as content modernization within the existing identity, not a redesign.

## Links and integrations

- Use the confirmed existing mailbox `linchpinglobal.dev@gmail.com`. The proposed `hello@linchpinglobal.net` address remains unlinked until verified.
- Preserve the confirmed phone, WhatsApp and address information from the content master and existing site evidence.
- Show requested social channel labels without links because confirmed profile destinations are unavailable. Do not invent URLs.
- Show the newsletter message and disabled Subscribe control, explicitly indicating that delivery is not configured.
- Do not render a contact form without approved fields, consent language, validation, spam protection and a delivery endpoint. Use mail and WhatsApp actions instead.
- Preserve the owner-supplied virtual tour unchanged and target its local entry file. Do not claim full independence or interaction parity until the export is audited.

## SEO and accessibility

- Each route has a specific title, description, canonical URL and Open Graph title/description.
- Preserve a single route-level H1, semantic sections, keyboard-operable navigation, useful media alt text and visible focus behavior.
- The brand logo alt text is `Linchpin Global — Envision | Empower | Evaluate`, replacing the legacy placeholder.

## Verification policy

- A route is content-modernized only after desktop, tablet and mobile browser checks pass.
- Automated local checks prove rendered content and configured interactions, not external service delivery or every behavior inside the virtual tour.
- Claims copied from the approved content master remain editorially pending when no independent evidence was supplied.
- Local commits are allowed as checkpoints. Pushes, deployments, production edits and real form submissions require separate approval.
