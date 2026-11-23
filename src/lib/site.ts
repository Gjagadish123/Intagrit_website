/**
 * Deploy-target config.
 *
 * The production site is a Node app on intagrit.com; the review builds are a
 * static export on a Hostinger subdomain. Both come out of this one codebase,
 * so the base URL and the indexing posture are read from the environment
 * rather than hardcoded — otherwise a staging build publishes canonicals and a
 * sitemap pointing at the live domain, which is how a staging copy ends up
 * outranking (or replacing) the real site in search results.
 *
 * Set in .env.local, or inline before the build:
 *   NEXT_PUBLIC_SITE_URL=https://review.intagrit.com
 *   NEXT_PUBLIC_NOINDEX=1
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://intagrit.com"
).replace(/\/$/, "");

/** Staging builds must never be indexed. */
export const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === "1";

/**
 * Sub-path the site is served from: "" on its own domain, "/Intagrit_website"
 * on GitHub Pages. next/link adds it by itself; plain <a>, CSS urls, media and
 * fetch() do not, so those go through withBase().
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? BASE_PATH + path : path;
}
