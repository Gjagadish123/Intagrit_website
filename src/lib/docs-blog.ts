import { PHASE_PRODUCTION_BUILD } from "next/constants";

import { BLOG_POSTS } from "@/lib/blog";
import { PROJECTS, type Project } from "@/lib/projects";

/**
 * Blog articles written in Google Docs.
 *
 * google-apps-script/blog-feed.gs publishes every Doc in one Drive folder as
 * JSON. On a Node deployment the Blog pages fetch that feed and refresh it in
 * the background at most once a minute (ISR), so a new or edited Doc shows up
 * without a code change, rebuild or redeploy. A static export takes a snapshot
 * of the feed at build time instead.
 *
 * Server-only: the feed URL and token never reach the browser.
 *   BLOG_FEED_URL    the Apps Script web app URL (ends in /exec)
 *   BLOG_FEED_TOKEN  the BLOG_FEED_TOKEN script property, when one is set
 * With no BLOG_FEED_URL the Blog shows only the project stories in lib/blog.ts.
 */

const FEED_URL = process.env.BLOG_FEED_URL?.trim() ?? "";
const FEED_TOKEN = process.env.BLOG_FEED_TOKEN?.trim() ?? "";

/** Seconds between background refreshes of the feed. */
const REVALIDATE_SECONDS = 60;

/**
 * A static export is a snapshot, so it must read the feed fresh. Next's fetch
 * cache would otherwise hand the build whatever an earlier run cached; a
 * per-build value in the URL gives each export its own cache entry.
 */
const EXPORT_STAMP = process.env.NEXT_STATIC_EXPORT === "1" ? String(Date.now()) : "";

export type DocRun = { t: string; b?: boolean; i?: boolean; href?: string };
export type DocImage = {
  type: "img";
  n: number;
  mime: string;
  w: number;
  h: number;
  alt: string;
  /** A file in public/ instead of a Doc image. Only the built-in example uses it. */
  src?: string;
};
export type DocBlock =
  | { type: "h2" | "h3" | "p"; runs: DocRun[] }
  | { type: "ul" | "ol"; items: { level: number; runs: DocRun[] }[] }
  | { type: "hr" }
  | { type: "table"; rows: string[][] }
  | DocImage;

export type DocPost = {
  /** Google Doc id. */
  id: string;
  /** Changes on every edit; part of image URLs so caches never serve an old picture. */
  version: string;
  slug: string;
  title: string;
  summary: string;
  /** True when the summary is also a paragraph of the body (so not repeated as a lede). */
  summaryInBody: boolean;
  topic: string;
  project?: Project;
  /** yyyy-mm-dd */
  date: string;
  /** ISO timestamp of the last edit. */
  updated: string;
  cover: DocImage | null;
  /** True when the cover image also appears inside the body. */
  coverInBody: boolean;
  blocks: DocBlock[];
  /** The built-in example article (lib/docs-blog-example.ts). */
  example?: boolean;
};

const IMAGE_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/gif": "gif",
  "image/webp": "webp",
};

function feedUrl(params: Record<string, string> = {}) {
  const url = new URL(FEED_URL);
  if (FEED_TOKEN) url.searchParams.set("token", FEED_TOKEN);
  if (EXPORT_STAMP) url.searchParams.set("build", EXPORT_STAMP);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url.toString();
}

/**
 * During `next build` a broken feed must not fail the whole site, so the Blog
 * is built without the Doc articles. At runtime the error is thrown instead:
 * ISR then keeps serving the last good page until the feed answers again.
 */
function feedFailed(what: string, err: unknown): [] {
  if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) {
    console.warn(`[docs-blog] ${what} failed, building without Google Docs articles:`, err);
    return [];
  }
  throw err instanceof Error ? err : new Error(String(err));
}

/** All published Doc articles, newest first. */
export async function getDocPosts(): Promise<DocPost[]> {
  if (!FEED_URL) return [];
  try {
    const res = await fetch(feedUrl(), {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["docs-blog"] },
    });
    if (!res.ok) throw new Error(`Blog feed answered HTTP ${res.status}`);
    const data = (await res.json()) as { posts?: unknown; error?: unknown };
    if (data.error) throw new Error(`Blog feed error: ${String(data.error)}`);
    if (!Array.isArray(data.posts)) throw new Error("Blog feed returned no posts list");
    return withUniqueSlugs(data.posts.map(toPost).filter((p): p is DocPost => p !== null));
  } catch (err) {
    return feedFailed("Fetching the blog feed", err);
  }
}

export async function getDocPost(slug: string) {
  return (await getDocPosts()).find((post) => post.slug === slug);
}

/** Path of one Doc image, served by app/blog-media/[doc]/[file]/route.ts. */
export function docImagePath(post: Pick<DocPost, "id" | "version">, image: DocImage) {
  if (image.src) return image.src;
  return `/blog-media/${post.id}/${image.n}-${post.version}.${IMAGE_EXT[image.mime]}`;
}

/** Route params for every image of every article (used by the static export). */
export function docImageParams(post: DocPost) {
  const images = post.blocks.filter((b): b is DocImage => b.type === "img");
  if (post.cover && !post.coverInBody) images.push(post.cover);
  return images.filter((image) => !image.src).map((image) => {
    const [, , doc, file] = docImagePath(post, image).split("/");
    return { doc, file };
  });
}

/** The bytes of one Doc image, or null when it is not part of a published article. */
export async function getDocImage(doc: string, file: string) {
  const match = /^(\d{1,4})-(\d{1,16})\.(png|jpg|gif|webp)$/.exec(file);
  if (!FEED_URL || !match) return null;
  const n = Number(match[1]);

  // Only images of articles currently in the feed: the route cannot be used to
  // pull anything else through the script.
  const post = (await getDocPosts()).find((p) => p.id === doc);
  const known =
    post &&
    (post.cover?.n === n || post.blocks.some((b) => b.type === "img" && b.n === n));
  if (!post || !known) return null;

  try {
    const res = await fetch(feedUrl({ image: doc, n: String(n) }), {
      next: { revalidate: 3600, tags: ["docs-blog"] },
    });
    if (!res.ok) throw new Error(`Blog feed answered HTTP ${res.status}`);
    const data = (await res.json()) as { mime?: unknown; data?: unknown; error?: unknown };
    if (data.error || typeof data.data !== "string" || typeof data.mime !== "string") {
      throw new Error(`Blog feed image error: ${String(data.error ?? "no data")}`);
    }
    if (!IMAGE_EXT[data.mime]) return null;
    return {
      mime: data.mime,
      bytes: Buffer.from(data.data, "base64"),
      current: match[2] === post.version,
    };
  } catch (err) {
    feedFailed("Fetching a blog image", err);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Feed parsing: the feed is outside data, so every field is checked.
// ---------------------------------------------------------------------------

type Raw = Record<string, unknown>;

const str = (value: unknown, max = 2000) => (typeof value === "string" ? value.slice(0, max) : "");
const isObj = (value: unknown): value is Raw => typeof value === "object" && value !== null;

function toRuns(value: unknown): DocRun[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isObj).flatMap((run) => {
    const t = str(run.t, 20000);
    if (!t) return [];
    const href = safeHref(str(run.href));
    return [{ t, ...(run.b ? { b: true } : {}), ...(run.i ? { i: true } : {}), ...(href ? { href } : {}) }];
  });
}

/** Links from a Doc: web, mail and phone only. Anything else is dropped. */
function safeHref(href: string) {
  if (!href) return "";
  if (href.startsWith("#") || (href.startsWith("/") && !href.startsWith("//"))) return href;
  try {
    const url = new URL(href);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? url.toString() : "";
  } catch {
    return "";
  }
}

function toImage(value: unknown): DocImage | null {
  if (!isObj(value) || value.type !== "img") return null;
  const n = Number(value.n);
  const mime = str(value.mime, 40);
  if (!Number.isInteger(n) || n < 0 || !IMAGE_EXT[mime]) return null;
  return {
    type: "img",
    n,
    mime,
    w: Math.max(0, Math.round(Number(value.w) || 0)),
    h: Math.max(0, Math.round(Number(value.h) || 0)),
    alt: str(value.alt, 300),
  };
}

function toBlock(value: unknown): DocBlock | null {
  if (!isObj(value)) return null;
  switch (value.type) {
    case "h2":
    case "h3":
    case "p": {
      const runs = toRuns(value.runs);
      return runs.length ? { type: value.type, runs } : null;
    }
    case "ul":
    case "ol": {
      const items = (Array.isArray(value.items) ? value.items : []).filter(isObj).flatMap((item) => {
        const runs = toRuns(item.runs);
        const level = Math.min(Math.max(Math.round(Number(item.level) || 0), 0), 4);
        return runs.length ? [{ level, runs }] : [];
      });
      return items.length ? { type: value.type, items } : null;
    }
    case "hr":
      return { type: "hr" };
    case "table": {
      const rows = (Array.isArray(value.rows) ? value.rows : [])
        .filter(Array.isArray)
        .map((row: unknown[]) => row.map((cell) => str(cell, 2000)));
      return rows.length ? { type: "table", rows } : null;
    }
    case "img":
      return toImage(value);
    default:
      return null;
  }
}

function findProject(name: string) {
  const key = name.trim().toLowerCase();
  if (!key) return undefined;
  return PROJECTS.find((p) => p.slug === key || p.name.toLowerCase() === key);
}

function toPost(value: unknown): DocPost | null {
  if (!isObj(value)) return null;
  const id = str(value.id, 200);
  const title = str(value.title, 300).trim();
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id) || !title) return null;

  const slug =
    str(value.slug, 100)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || id.toLowerCase();
  const date = /^\d{4}-\d{2}-\d{2}$/.test(str(value.date, 10)) ? str(value.date, 10) : "";
  const updated = Number.isNaN(Date.parse(str(value.updated, 40))) ? "" : str(value.updated, 40);
  const project = findProject(str(value.project, 100));

  return {
    id,
    version: /^\d{1,16}$/.test(str(value.version, 16)) ? str(value.version, 16) : "0",
    slug,
    title,
    summary: str(value.summary, 600).trim(),
    summaryInBody: value.summaryInBody === true,
    topic: str(value.topic, 60).trim() || project?.domain || "",
    project,
    date: date || updated.slice(0, 10),
    updated: updated || date,
    cover: toImage(value.cover),
    coverInBody: value.coverInBody === true,
    blocks: (Array.isArray(value.blocks) ? value.blocks : [])
      .map(toBlock)
      .filter((b): b is DocBlock => b !== null),
  };
}

/** Project stories keep their addresses; a Doc with the same slug gets a suffix. */
function withUniqueSlugs(posts: DocPost[]) {
  const taken = new Set(BLOG_POSTS.map((post) => post.slug));
  return posts.map((post) => {
    let slug = post.slug;
    for (let i = 2; taken.has(slug); i++) slug = `${post.slug}-${i}`;
    taken.add(slug);
    return slug === post.slug ? post : { ...post, slug };
  });
}

/** "9 December 2026" for a yyyy-mm-dd date. */
export function formatPostDate(date: string) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
