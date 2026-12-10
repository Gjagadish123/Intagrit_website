import { docImageParams, getDocImage, getDocPosts } from "@/lib/docs-blog";

/**
 * Images from Google Docs articles. A Doc's own image links expire, so the
 * site serves them itself: /blog-media/<doc id>/<index>-<version>.<ext>.
 * The version changes with every edit of the Doc, so a URL's bytes never
 * change and browsers and CDNs may keep them for good.
 */

type Params = { doc: string; file: string };

export async function generateStaticParams(): Promise<Params[]> {
  // A Node deployment fetches images on first request; nothing to prebuild.
  if (process.env.NEXT_STATIC_EXPORT !== "1") return [];
  const params = (await getDocPosts()).flatMap(docImageParams);
  // `output: "export"` refuses a dynamic route without params, so a site with
  // no Doc images gets one placeholder, which answers 404.
  return params.length ? params : [{ doc: "none", file: "none" }];
}

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { doc, file } = await params;
  const image = await getDocImage(doc, file);
  if (!image) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(image.bytes), {
    headers: {
      "Content-Type": image.mime,
      // An outdated version still answers (pages cached before an edit link
      // to it), but only briefly, as it now carries the newest picture.
      "Cache-Control": image.current
        ? "public, max-age=31536000, immutable"
        : "public, max-age=300",
    },
  });
}
