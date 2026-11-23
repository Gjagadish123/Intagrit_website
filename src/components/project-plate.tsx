import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

/**
 * The project image treatment, shared by every surface that shows a project.
 *
 * Art direction (refero-locked): photography is desaturated and duotoned to the
 * project's own tint so eight unrelated source images read as one system rather
 * than as stock, then framed with a hairline and annotated with a mono plate —
 * imagery that labels itself instead of decorating. Hovering restores full
 * colour, so the real photograph is still the payoff.
 */
export function ProjectPlate({
  project,
  index,
  priority = false,
  sizes = "(min-width: 768px) 40vw, 100vw",
  className,
}: {
  project: Project;
  index?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure
      data-cursor="view"
      data-cursor-label={project.name}
      className={cn(
        "border-ink/10 relative isolate aspect-[16/11] overflow-hidden rounded-2xl border",
        className
      )}
      style={{ background: project.tint }}
    >
      <Image
        src={project.image}
        alt={project.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="scale-[1.02] object-cover grayscale-[0.85] contrast-[1.06] transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover/card:scale-[1.06] group-hover/card:grayscale-0"
      />

      {/* Duotone: colour comes from the project tint, luminosity from the photo. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-90 transition-opacity duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover/card:opacity-0"
        style={{ background: project.tint, mixBlendMode: "color" }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: `linear-gradient(180deg, ${project.tint}12, ${project.tint}96)` }}
      />

      {/* Technical annotation plate */}
      <figcaption className="absolute inset-x-0 bottom-0 truncate px-4 py-3 font-mono text-[10px] tracking-[0.14em] text-white/85 uppercase">
        {project.domain}
      </figcaption>

      {typeof index === "number" && (
        <span className="text-ink absolute top-4 right-4 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}

      <span className="text-ink absolute bottom-12 left-4 flex h-9 max-w-9 items-center gap-2 overflow-hidden rounded-full bg-white pr-2 pl-2 transition-[max-width] duration-300 ease-in-out group-hover/card:max-w-[220px]">
        <ArrowRight
          strokeWidth={2}
          className="ml-0.5 size-[15px] flex-none -rotate-45 transition-transform duration-300 group-hover/card:rotate-0"
        />
        <span className="pr-2 text-[13px] font-medium whitespace-nowrap opacity-0 transition-opacity delay-100 duration-300 group-hover/card:opacity-100">
          Read the story
        </span>
      </span>
    </figure>
  );
}
