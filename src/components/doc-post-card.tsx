import Link from "next/link";

import { DocPlate } from "@/components/doc-plate";
import { formatPostDate, type DocPost } from "@/lib/docs-blog";

/** Blog grid card for a Google Docs article; the twin of PostCard. */
export function DocPostCard({ post, priority = false }: { post: DocPost; priority?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group/card block">
      <DocPlate
        post={post}
        priority={priority}
        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
      />
      {post.date && (
        <p className="mt-[18px] font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
          {formatPostDate(post.date)}
        </p>
      )}
      <h2
        className={`group-hover/card:text-orange ${post.date ? "mt-2" : "mt-[18px]"} text-[clamp(18px,1.5vw,21px)] leading-[1.25] font-semibold tracking-[-0.015em] text-balance transition-colors duration-300`}
      >
        {post.title}
      </h2>
      {post.summary && (
        <p className="mt-2.5 line-clamp-3 text-[clamp(14px,1.05vw,15px)] leading-relaxed text-gray-600">
          {post.summary}
        </p>
      )}
    </Link>
  );
}
