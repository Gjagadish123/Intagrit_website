import type { MetadataRoute } from "next";

import { NOINDEX, SITE_URL } from "@/lib/site";

// Required by `output: "export"`, and a no-op for the Node build: both outputs
// are generated once at build time from static data.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // A review build blocks everything: a crawlable staging copy competes with
  // the real site for the same content.
  if (NOINDEX) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
