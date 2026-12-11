# Homepage Real Estate showcase

Added immediately after E-Learning and before Intelligent Automation. Uses the existing
training section's grid, glass cards, heading, reveal, spotlight and theme styles.
The dedicated component is `src/components/site/RealEstateShowcase.tsx`, with copy in
`src/content/home.ts` and narrowly scoped CSS in `public/linchpin-native.css`.
All links point to the existing `/services/real-estate-solutions/` service page.

The three owner-supplied clips contain two unique files: `1day.mp4` and `1.1day.mp4`
are byte-identical (SHA-256 5008ca53690e0ded09a59b0b86120e13c676cb0d8e3825491fdbd69f4f278e96).
Both unique takes are retained in full, converted to H.264 720x1280 with faststart,
and presented side by side without cropping, with locally generated posters.
The existing viewport-aware service video runtime loads/plays the muted loops only
near the viewport and respects reduced motion. No runtime or dependency change.

Verification: 13/13 targeted structural and menu tests passed using the environment's
global TypeScript. Both MP4s decoded without FFmpeg errors. Offline Chromium layout
of the rendered section with existing CSS and fallback fonts showed no horizontal
element overflow at 320, 390, 768, 1024, 1440 and 1920px in both themes (12 checks).
This is isolated section evidence, not full Next.js browser verification. Next.js and
project dependencies were not bundled and the package registry was unreachable;
browser URL navigation was also blocked. Production build, full-site visual checks
with project fonts, and actual browser video playback remain to be verified locally.
No deployment or git commit was performed.
