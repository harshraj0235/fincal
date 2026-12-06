import type { NextConfig } from "next";

// The site is a static export served by Cloudflare Pages (build output: out/).
// Redirects are not handled here: `output: 'export'` ignores redirects(). They live in src/data/redirects/*.json
// and growth/pages-redirects.mjs turns them into public/_redirects, which Cloudflare applies as 301s.
const nextConfig: NextConfig = {
  output: "export",

  // TypeScript & Lint: skip for faster builds
  typescript: {
    ignoreBuildErrors: true,
  },

  // Static export has no image optimizer
  images: {
    unoptimized: true,
  },

  // Every page is written as <path>/index.html, which Cloudflare Pages serves at <path>/
  trailingSlash: true,

  poweredByHeader: false,
};

export default nextConfig;
