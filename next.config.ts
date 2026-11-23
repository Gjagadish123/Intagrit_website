import type { NextConfig } from "next";

/**
 * Two deploy targets out of one codebase.
 *
 *   npm run build         → Node app (Vercel, VPS, anything running `next start`).
 *                           Image optimization and redirects both work.
 *
 *   npm run build:static  → static `out/` folder for Hostinger shared hosting.
 *                           `output: "export"` forbids the image optimizer and
 *                           redirects(), so both are disabled below and the
 *                           redirect moves to public/.htaccess instead.
 */
const isStatic = process.env.NEXT_STATIC_EXPORT === "1";
// Set for GitHub Pages (served from /<repo>); empty for a site on its own domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const, trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),

  images: {
    // The exporter has no server to optimize through, so images are served
    // as-authored. They are pre-compressed in public/images for that reason.
    // The loader only adds the base path; nothing is resized at runtime.
    ...(isStatic ? { loader: "custom" as const, loaderFile: "./src/lib/image-loader.ts" } : {}),
  },

  // Not supported under `output: "export"` — public/.htaccess carries it there.
  ...(isStatic
    ? {}
    : {
        // The WordPress site published this slug; keep existing links working.
        async redirects() {
          return [
            { source: "/privacy-policy-2", destination: "/privacy-policy", permanent: true },
            { source: "/work", destination: "/services/software-development", permanent: true },
            { source: "/work/:slug", destination: "/blog/:slug", permanent: true },
            { source: "/blog/tazafresh", destination: "/blog/tazameat", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
