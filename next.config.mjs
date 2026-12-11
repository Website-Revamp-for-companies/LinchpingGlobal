export default {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // `STATIC_EXPORT=1 npm run build` writes a fully static site to out/ (any static host works).
  ...(process.env.STATIC_EXPORT ? {output: 'export', images: {unoptimized: true}} : {}),
  // The managed environment suppresses stdout from detached tsc child processes.
  // Use Next.js's documented compiler API path; `npm run typecheck` still runs tsc directly.
  experimental: {useTypeScriptCli: false},
};
