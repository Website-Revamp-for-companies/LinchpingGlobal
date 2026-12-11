# Header / nav correction — v3 (2026-12-04)

User request: remove the white rounded background div behind the nav bar; remove the
jumping (roll) hover animation on the nav tabs.

## Changes (public/linchpin-native.css, src/components/site/SiteHeader.tsx)
1. Removed `.lp-header__bar::before` — the glass pill that rendered as a white rounded
   container in the light theme (`--glass: rgba(255,255,255,.58)` /
   `--glass-strong: rgba(255,255,255,.82)`). `.lp-header__bar` is now fully transparent
   with no border, shadow or backdrop blur in both the resting and `.is-scrolled` states.
2. Added `.lp-header::before`: a full-bleed, masked top-fade + blur shown only while
   `.is-scrolled`. No rounded edge and no visible box — it only keeps the links legible
   when the sticky header re-reveals over page content (see after-revealed.png; without
   it the links overlapped the VR module card illegibly).
3. Removed the `lp-roll` hover animation and the `.lp-nav__label::after` duplicate label,
   plus the now-unused `data-text` attribute on the nav label. Hover is now a plain colour
   transition; the sliding `.lp-nav__glow` pill (pointer-follow) is unchanged.

## Evidence
- before-light-top.png — white rounded pill present
- final-light-top.png / final-dark-top.png — pill removed, 1440x900
- after-revealed.png — sticky header re-revealed over content, fade scrim active
- after-tablet-top.png (820), after-mobile-menu.png (390) — mobile overlay unaffected
- hover.png — hover state; computed `animation-name: none`, `::after content: none`

## Verification
- typecheck: passed
- unit tests: 17/17 passed
- next build: passed (all 15 routes prerendered)
- Desktop 1440, tablet 820, mobile 390 captured; mobile menu open/close works.

## Gaps
- Repo is not a git checkout here, so no local commit checkpoint was made.
- Not pushed or deployed.
