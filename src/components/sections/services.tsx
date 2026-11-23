import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { PillarMotif } from "@/components/pillar-motif";
import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { PILLARS } from "@/lib/services";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" data-screen-label="Services" className="bg-[#F5F5F5] py-[clamp(64px,7.5vw,112px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <SectionIntro
          index="02"
          label="Capabilities"
          badge="What we do"
          title={
            <>
              Every practice.
              <br className="hidden sm:inline" />
              <span className="sm:hidden"> </span>
              One accountable partner.
            </>
          }
          lede="SAP platform, analytics, security, integration, software, AI, DevOps, procurement, and people — capabilities that never lose each other in handoffs."
        />

        <div className="mt-[clamp(48px,5.5vw,80px)]">
          {PILLARS.map((pillar) => {
            // The flagship practice sits solid among outlined siblings — the
            // section's focal point, and the positioning stated visually.
            const isFlagship = pillar.slug === "sap-btp";
            // No stagger delay: each row owns its own ScrollTrigger, so a delay
            // is dead time before the row starts, not a stagger.
            return (
            <Reveal key={pillar.slug}>
              <Link
                href={`/services/${pillar.slug}`}
                aria-label={pillar.title}
                data-cursor="view"
                data-cursor-label={pillar.title}
                className="group relative block border-t border-[#D2D2CE] py-[clamp(26px,3.4vw,48px)] last:border-b"
              >
                <span
                  aria-hidden="true"
                  className="bg-orange absolute inset-x-0 top-[-1px] h-[2px] origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />

                <div className="grid gap-x-[clamp(24px,4vw,72px)] gap-y-7 md:grid-cols-[1fr_auto] md:items-center">
                  <div className="min-w-0">
                    <h3
                      className={cn(
                        "text-[clamp(1.9rem,6.2vw,5rem)] leading-[0.98] font-medium tracking-[-0.035em] text-balance uppercase",
                        !isFlagship && "type-outline"
                      )}
                    >
                      {pillar.title}
                    </h3>

                    <p className="mt-[clamp(16px,1.8vw,26px)] max-w-[620px] text-[clamp(14px,1.05vw,15px)] leading-[1.6] text-gray-600">
                      {pillar.intro}
                    </p>

                    <ul className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] tracking-[0.04em] text-gray-600">
                      {pillar.services.map((service, s) => (
                        <li key={service.slug} className="flex items-center gap-2.5">
                          {s > 0 && <span aria-hidden="true" className="text-gray-300">/</span>}
                          <span className="transition-colors duration-500 group-hover:text-ink">
                            {service.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-[clamp(20px,2.6vw,40px)]">
                    <span
                      className={cn(
                        "size-[clamp(56px,6.4vw,92px)] transition-colors duration-700 group-hover:text-ink/75",
                        isFlagship ? "text-ink/55" : "text-ink/30"
                      )}
                    >
                      <PillarMotif slug={pillar.slug} />
                    </span>
                    <span className="text-ink grid size-[clamp(40px,3.2vw,52px)] flex-none place-items-center rounded-full border border-gray-300 transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                      <ArrowRight
                        size={17}
                        strokeWidth={2}
                        className="-rotate-45 transition-transform duration-500 group-hover:rotate-0"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-[clamp(40px,4vw,56px)] flex">
            <CtaLink href="/services" variant="dark">
              Every service in depth
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
