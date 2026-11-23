import type { Metadata } from "next";

/**
 * Next 16 merges `openGraph` shallowly — a page that sets any of it replaces
 * the layout's object entirely. This builds a complete per-page OG object so
 * pages never inherit the home og:url/title by accident.
 */
export function og(
  title: string,
  description: string,
  url: string,
  image?: string
): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: "IntaGrit Technology",
    locale: "en_US",
    url,
    title,
    description,
    ...(image ? { images: [{ url: image }] } : {}),
  };
}
