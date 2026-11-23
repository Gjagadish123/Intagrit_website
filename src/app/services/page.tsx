import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { PillarMotif } from "@/components/pillar-motif";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { og } from "@/lib/seo";
import { ALL_SERVICES, PILLARS } from "@/lib/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SAP Business Technology Platform, SAP Analytics Cloud, cyber security, integration, software development, AI automations, DevOps, SAP Ariba, and IT workforce solutions — the practices IntaGrit runs for enterprises across India, the US, and the Gulf.",
  alternates: { canonical: "/services" },
  openGraph: og(
    "Services — IntaGrit Technology",
    "SAP BTP, SAP Analytics Cloud, cyber security, integration, AI automations, DevOps, SAP Ariba, and IT workforce solutions under one accountable partner.",
    "/services"
  ),
};

const ENGAGEMENTS = [
  {
    num: "01",
    title: "Project delivery",
    tag: "Fixed scope",
    body: "A scoped statement of work with a defined budget and timeline. Best for implementations, migrations, and rollouts with known boundaries.",
  },
  {
    num: "02",
    title: "Managed capacity",
    tag: "Monthly",
    body: "Certified specialists inside your rituals and systems — remote, on-site, or hybrid — scaling up and down as the roadmap needs.",
  },
  {
    num: "03",
    title: "Assessment & advisory",
    tag: "2–4 weeks",
    body: "A penetration test, security architecture review, or integration audit — findings, risk ratings, and a remediation plan you can act on.",
  },
];

const SERVICES_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "IntaGrit Technology services",
  itemListElement: ALL_SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.short,
      provider: { "@type": "Organization", name: "IntaGrit Technology" },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SERVICES_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <PageHero
        file="Services"
        eyebrow="Capabilities"
        title={
          <>
            Every capability,
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            one accountable partner.
          </>
        }
        lede="SAP BTP, SAP Analytics Cloud, cyber security, integration, software development, AI automations, DevOps, SAP Ariba, and IT workforce — delivered by certified specialists who stay from first workshop through ongoing support."
      />

      <main>
        {/* Practice index. The flagship spans both columns; the rest pair up. */}
        <section className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="grid gap-[clamp(20px,2.4vw,32px)] md:grid-cols-2">
              {PILLARS.map((pillar, i) => {
                const flagship = i === 0;
                // After the flagship the rest pair up, so an odd one out goes wide.
                const wide = flagship || (i === PILLARS.length - 1 && PILLARS.length % 2 === 0);
                return (
                  <Reveal
                    key={pillar.slug}
                    delay={Math.min(i * 0.06, 0.24)}
                    // Reveal is the grid child, so the span has to live here —
                    // on the Link it would be a grandchild and never apply.
                    className={cn("h-full", wide && "md:col-span-2")}
                  >
                    <Link
                      href={`/services/${pillar.slug}`}
                      data-cursor="view"
                      data-cursor-label={pillar.title}
                      className="group relative block h-full rounded-2xl border border-gray-200 bg-white p-[clamp(16px,1.8vw,24px)] transition-colors duration-500 hover:border-gray-400"
                    >
                      <span
                        className={cn(
                          "relative block overflow-hidden rounded-xl",
                          wide ? "aspect-[3/2] md:aspect-[21/9]" : "aspect-[3/2]"
                        )}
                      >
                        <Image
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          fill
                          priority={flagship}
                          sizes={
                            wide
                              ? "(min-width: 1440px) 1344px, 92vw"
                              : "(min-width: 768px) 46vw, 92vw"
                          }
                          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-[1.03]"
                        />
                      </span>

                      <span className="mt-6 flex items-start justify-between gap-4">
                        <span className="group-hover:text-orange block text-[clamp(1.4rem,2.6vw,2.1rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance transition-colors duration-300">
                          {pillar.title}
                        </span>
                        <span className="text-ink group-hover:border-ink group-hover:bg-ink mt-1 grid size-9 flex-none place-items-center rounded-full border border-gray-300 transition-colors duration-500 group-hover:text-white">
                          <ArrowUpRight className="size-4" strokeWidth={2} />
                        </span>
                      </span>

                      <span className="mt-3 block max-w-[640px] text-[clamp(14px,1.1vw,16px)] leading-[1.6] text-gray-600">
                        {pillar.intro}
                      </span>

                      <span className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] text-gray-500">
                        {pillar.services.map((s, n) => (
                          <span key={s.slug} className="flex items-center gap-2.5">
                            {n > 0 && (
                              <span aria-hidden="true" className="text-gray-300">
                                /
                              </span>
                            )}
                            {s.title}
                          </span>
                        ))}
                      </span>

                      <span className="text-ink/12 group-hover:text-ink/25 pointer-events-none absolute top-[clamp(28px,3vw,40px)] right-[clamp(28px,3vw,40px)] size-11 transition-colors duration-700">
                        <PillarMotif slug={pillar.slug} />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F5F5F5] py-[clamp(56px,6.5vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="mb-[clamp(32px,4vw,56px)] flex justify-between gap-4 border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
              <span>Engagement models</span>
              <span>How we work together</span>
            </div>
            <Reveal>
              <h2 className="mb-[clamp(36px,4vw,56px)] max-w-[820px] text-[clamp(1.7rem,3.6vw,2.9rem)] leading-[1.12] font-medium tracking-[-0.025em]">
                Three ways to start. All of them end with something running in production.
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-x-[clamp(24px,3vw,48px)] gap-y-10 md:grid-cols-3">
              {ENGAGEMENTS.map((e, i) => (
                <Reveal key={e.num} delay={i * 0.08}>
                  <div className="border-t border-gray-300 pt-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-mono text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium tracking-[-0.04em] text-gray-500">
                        {e.num}
                      </p>
                      <p className="font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-gray-600 uppercase">
                        {e.tag}
                      </p>
                    </div>
                    <h3 className="mt-4 text-[clamp(18px,1.7vw,22px)] font-semibold tracking-[-0.015em]">
                      {e.title}
                    </h3>
                    <p className="mt-3 text-[clamp(14px,1.1vw,15px)] leading-[1.65] text-gray-600">
                      {e.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div className="mt-[clamp(36px,4vw,56px)] flex">
                <CtaLink href="/contact" variant="dark">
                  Book a discovery call
                </CtaLink>
              </div>
            </Reveal>
          </div>
        </section>

        <CtaBand />
      </main>

      <Footer />
    </>
  );
}
