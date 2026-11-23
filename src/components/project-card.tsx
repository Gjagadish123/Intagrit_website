import Link from "next/link";

import { ProjectPlate } from "@/components/project-plate";
import { MagicCard } from "@/components/ui/magic-card";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/blog/${project.slug}`} className="group/card block">
      <MagicCard className="rounded-2xl" gradientColor={project.tint} gradientOpacity={0.25}>
        <ProjectPlate project={project} sizes="(min-width: 768px) 50vw, 100vw" />
      </MagicCard>

      <div className="mt-[18px] flex items-baseline justify-between gap-4">
        <h3 className="text-[clamp(17px,1.4vw,20px)] font-semibold tracking-[-0.015em]">
          {project.name}
        </h3>
        <span className="font-mono text-[11px] tracking-[0.1em] whitespace-nowrap text-gray-600 uppercase">
          {project.domain}
        </span>
      </div>
      <p className="mt-2 max-w-[560px] text-[clamp(13px,1vw,14px)] leading-relaxed text-gray-600">
        {project.summary}
      </p>
    </Link>
  );
}
