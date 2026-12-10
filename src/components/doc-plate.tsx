import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { ProjectPlate } from "@/components/project-plate";
import { docImagePath, type DocPost } from "@/lib/docs-blog";
import { cn } from "@/lib/utils";

/**
 * Card visual for a Google Docs article, framed like ProjectPlate so Doc
 * articles and project stories sit together as one set. Uses the Doc's cover
 * image; else the linked project's photo; else a typographic plate.
 */
export function DocPlate({
  post,
  priority = false,
  sizes = "(min-width: 768px) 40vw, 100vw",
  className,
}: {
  post: DocPost;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (!post.cover && post.project) {
    return (
      <ProjectPlate project={post.project} priority={priority} sizes={sizes} className={className} />
    );
  }

  return (
    <figure
      data-cursor="view"
      data-cursor-label={post.topic || "Article"}
      className={cn(
        "border-ink/10 bg-ink relative isolate aspect-[16/11] overflow-hidden rounded-2xl border",
        className
      )}
    >
      {post.cover ? (
        <Image
          src={docImagePath(post, post.cover)}
          alt={post.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="scale-[1.02] object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover/card:scale-[1.06]"
        />
      ) : (
        <span aria-hidden="true" className="absolute inset-0">
          <span
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 100% 0%, rgba(255,107,44,0.38), rgba(255,107,44,0) 55%)",
            }}
          />
          <span
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.14em] text-white/70 uppercase">
            IntaGrit&reg; Technology
          </span>
          <span className="absolute right-5 bottom-16 left-5 line-clamp-2 text-[clamp(1.4rem,2.6vw,2.1rem)] leading-[1.08] font-medium tracking-[-0.025em] text-white">
            {post.topic || "Article"}
          </span>
        </span>
      )}

      {post.cover && post.topic && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3"
            style={{ background: "linear-gradient(180deg, rgba(14,17,22,0), rgba(14,17,22,0.55))" }}
          />
          <figcaption className="absolute inset-x-0 bottom-0 truncate px-4 py-3 font-mono text-[10px] tracking-[0.14em] text-white/85 uppercase">
            {post.topic}
          </figcaption>
        </>
      )}

      <span
        className={cn(
          "text-ink absolute left-4 flex h-9 max-w-9 items-center gap-2 overflow-hidden rounded-full bg-white pr-2 pl-2 transition-[max-width] duration-300 ease-in-out group-hover/card:max-w-[220px]",
          post.cover && post.topic ? "bottom-12" : "bottom-4"
        )}
      >
        <ArrowRight
          strokeWidth={2}
          className="ml-0.5 size-[15px] flex-none -rotate-45 transition-transform duration-300 group-hover/card:rotate-0"
        />
        <span className="pr-2 text-[13px] font-medium whitespace-nowrap opacity-0 transition-opacity delay-100 duration-300 group-hover/card:opacity-100">
          Read the article
        </span>
      </span>
    </figure>
  );
}
