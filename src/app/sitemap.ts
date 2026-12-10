import type { MetadataRoute } from "next";

import { BLOG_POSTS } from "@/lib/blog";
import { getDocPosts } from "@/lib/docs-blog";
import { LEGAL_DOCS } from "@/lib/legal";
import { PILLARS } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

// Required by `output: "export"`. On the Node build the sitemap is generated at
// build time and refreshed with the Google Docs blog feed (see lib/docs-blog.ts).
export const dynamic = "force-static";

const BASE = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = ["", "/services", "/blog", "/about", "/careers", "/contact"].map(
    (path) => ({
      url: `${BASE}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: path === "" ? 1 : 0.8,
    })
  );

  const practiceRoutes: MetadataRoute.Sitemap = PILLARS.map((pillar) => ({
    url: `${BASE}/services/${pillar.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const legalRoutes: MetadataRoute.Sitemap = LEGAL_DOCS.map((doc) => ({
    url: `${BASE}/${doc.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const docRoutes: MetadataRoute.Sitemap = (await getDocPosts()).map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: post.updated ? new Date(post.updated) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...practiceRoutes, ...docRoutes, ...blogRoutes, ...legalRoutes];
}
