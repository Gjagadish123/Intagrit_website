import Link from "next/link";

import { ProjectPlate } from "@/components/project-plate";
import type { BlogPost } from "@/lib/blog";

export function PostCard({ post, priority = false }: { post: BlogPost; priority?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group/card block">
      <ProjectPlate
        project={post.project}
        priority={priority}
        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
      />
      <h2 className="group-hover/card:text-orange mt-[18px] text-[clamp(18px,1.5vw,21px)] leading-[1.25] font-semibold tracking-[-0.015em] text-balance transition-colors duration-300">
        {post.title}
      </h2>
      <p className="mt-2.5 text-[clamp(14px,1.05vw,15px)] leading-relaxed text-gray-600">
        {post.excerpt}
      </p>
    </Link>
  );
}
