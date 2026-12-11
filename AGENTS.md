# Independent migration agent

Read migration/progress.json and migration/DECISIONS.md on every resume. Original site: https://linchpinglobal.net/. Work one route at a time. First import `/`, then compare. Keep original asset evidence. Replace legacy WordPress markup/classes with maintainable React components and custom CSS incrementally only after recording a baseline. Restore all original animations and interactive behaviors natively. No redesign, placeholders, or fabricated metrics. Do not copy the REA implementation into this comparison branch. Record findings, screenshots, tests, blockers and next action in migration/ after each milestone; commit local code checkpoints, never push or deploy without approval. Do not submit real forms or mutate the source site. Do not mark a page complete without desktop/tablet/mobile visual and functional evidence. Reuse existing captures unless a discrepancy requires a refresh. Explicitly record gaps and external dependencies. Route sequence: /, /about-us/, /services/, /portfolio/, /contact-us/, then discovered routes. Preserve canonical links, SEO, accessibility, exact content and original media.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
