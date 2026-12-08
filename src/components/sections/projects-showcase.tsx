import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { PROJECTS } from "@/lib/projects";

/** The delivered work, following the capabilities on the Software Development practice page. */
export function ProjectsShowcase() {
  const [lead, ...rest] = PROJECTS;

  return (
    <section id="projects" className="scroll-mt-24 bg-[#F5F5F5] py-[clamp(56px,6.5vw,104px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <div className="mb-[clamp(32px,4vw,56px)] border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
          Selected projects
        </div>

        <Reveal>
          <h2 className="max-w-[960px] text-[clamp(1.9rem,4.6vw,3.7rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance">
            Real products, running real businesses.
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-5 max-w-[640px] text-[clamp(15px,1.15vw,17px)] leading-[1.65] text-gray-600">
            Field sales teams, gyms, hospitals, district governments, and D2C brands run their daily
            operations on software we engineered.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="bg-ink mt-[clamp(36px,4.5vw,64px)] grid overflow-hidden rounded-2xl text-white lg:grid-cols-[1.25fr_1fr]">
            <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[480px]">
              <Image
                src={lead.image}
                alt={lead.alt}
                fill
                priority
                sizes="(min-width: 1024px) 56vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-[clamp(24px,3.4vw,56px)]">
              <p className="font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">
                Featured · {lead.domain}
              </p>
              <h3 className="mt-4 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05] font-medium tracking-[-0.03em]">
                {lead.name}
              </h3>
              <p className="mt-3 text-[clamp(16px,1.3vw,19px)] leading-[1.4] font-medium text-white/90">
                {lead.tagline}
              </p>
              <p className="mt-4 text-[clamp(14px,1.05vw,15px)] leading-relaxed text-white/70">
                {lead.summary}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <CtaLink href={`/blog/${lead.slug}`} variant="white">
                  Read the story
                </CtaLink>
                {lead.url && (
                  <a
                    href={lead.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 transition-colors duration-300 hover:text-white"
                  >
                    Visit {new URL(lead.url).hostname}
                    <ArrowUpRight className="size-4" strokeWidth={2} />
                  </a>
                )}
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-[clamp(40px,5vw,72px)] grid grid-cols-1 gap-x-[clamp(20px,2vw,28px)] gap-y-[clamp(36px,4vw,56px)] md:grid-cols-2">
          {/* Each card rises in as it scrolls into view; the right-hand column
              follows a beat behind the left, so each pair cascades in. */}
          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={i % 2 ? 0.12 : 0}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
