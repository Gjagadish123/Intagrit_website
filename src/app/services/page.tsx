import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { og } from "@/lib/seo";
import { ALL_SERVICES, PILLARS } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SAP Business Technology Platform, SAP Analytics Cloud, cyber security, integration, software development, AI automations, DevOps, SAP Ariba, and IT workforce solutions: the practices IntaGrit runs for enterprises across India, the US, and the Gulf.",
  alternates: { canonical: "/services" },
  openGraph: og(
    "Services | IntaGrit Technology",
    "SAP BTP, SAP Analytics Cloud, cyber security, integration, AI automations, DevOps, SAP Ariba, and IT workforce solutions under one accountable partner.",
    "/services"
  ),
};

/** Service tags shown per practice card; the rest collapse into "+N more". */
const MAX_TAGS = 4;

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
    body: "Certified specialists who work inside your rituals and systems, whether remote, on-site, or hybrid, and scale up or down as the roadmap needs.",
  },
  {
    num: "03",
    title: "Assessment & advisory",
    tag: "2 to 4 weeks",
    body: "A penetration test, security architecture review, or integration audit, delivered with findings, risk ratings, and a remediation plan you can act on.",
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

      <PageHero file="Services" eyebrow="Our services" />

      <main>
        {/* Practice index: one even grid of equal cards (3 / 2 / 1 columns). */}
        <section className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="grid grid-cols-1 gap-[clamp(16px,2vw,28px)] md:grid-cols-2 lg:grid-cols-3">
              {PILLARS.map((pillar, i) => {
                const shown = pillar.services.slice(0, MAX_TAGS);
                const more = pillar.services.length - shown.length;
                return (
                  // Reveal is the grid child, so h-full lives here for equal-height cards.
                  <Reveal key={pillar.slug} delay={(i % 3) * 0.06} className="h-full">
                    <Link
                      href={`/services/${pillar.slug}`}
                      data-cursor="view"
                      data-cursor-label={pillar.title}
                      className="group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-[clamp(12px,1.2vw,16px)] transition-colors duration-500 hover:border-gray-400"
                    >
                      <span className="relative block aspect-[16/9] overflow-hidden rounded-xl">
                        <Image
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          fill
                          priority={i < 3}
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-[1.03]"
                        />
                      </span>

                      <span className="flex flex-1 flex-col px-[clamp(4px,0.6vw,8px)] pt-5 pb-1">
                        <span className="flex items-start justify-between gap-3">
                          <span className="group-hover:text-orange block text-[clamp(1.15rem,1.5vw,1.4rem)] leading-[1.15] font-medium tracking-[-0.02em] text-balance transition-colors duration-300">
                            {pillar.title}
                          </span>
                          <span className="text-ink group-hover:border-ink group-hover:bg-ink grid size-8 flex-none place-items-center rounded-full border border-gray-300 transition-colors duration-500 group-hover:text-white">
                            <ArrowUpRight className="size-3.5" strokeWidth={2} />
                          </span>
                        </span>

                        <span className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-600">
                          {pillar.intro}
                        </span>

                        {/* mt-auto pins the tags to the card's foot, so every row
                            lines up; pt-5 keeps a gap when the intro is longest. */}
                        <span className="mt-auto block pt-5">
                          <span className="flex flex-wrap gap-1.5 border-t border-gray-100 pt-4">
                            {shown.map((s) => (
                              <span
                                key={s.slug}
                                className="rounded-full bg-[#F5F5F5] px-2.5 py-1 font-mono text-[10.5px] leading-tight text-gray-600"
                              >
                                {s.title}
                              </span>
                            ))}
                            {more > 0 && (
                              <span className="px-1.5 py-1 font-mono text-[10.5px] leading-tight text-gray-500">
                                +{more} more
                              </span>
                            )}
                          </span>
                        </span>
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
