import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { PillarMotif } from "@/components/pillar-motif";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { PlatformFeatures } from "@/components/sections/platform-features";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { getProject } from "@/lib/projects";
import { og } from "@/lib/seo";
import { PILLARS, getPillar, pillarNeighbours } from "@/lib/services";
import { cn } from "@/lib/utils";

type Params = { pillar: string };

/** Practices whose page has no banner photo under the hero. */
const NO_BANNER = new Set(["software-development", "sap-btp"]);

export function generateStaticParams(): Params[] {
  return PILLARS.map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { pillar: slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) return {};

  const url = `/services/${pillar.slug}`;
  return {
    title: pillar.title,
    description: pillar.intro,
    alternates: { canonical: url },
    openGraph: og(`${pillar.title} | IntaGrit Technology`, pillar.intro, url, pillar.image),
  };
}

export default async function PracticePage({ params }: { params: Promise<Params> }) {
  const { pillar: slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) notFound();

  const { prev, next } = pillarNeighbours(pillar.slug);
  const isSoftware = pillar.slug === "software-development";
  // These practices open straight on their capabilities, with no banner photo
  // (Software Development's project showcase carries its imagery instead).
  // The image still serves as the link-preview picture.
  const showBanner = !NO_BANNER.has(pillar.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${pillar.title} services`,
    itemListElement: pillar.services.map((s, i) => ({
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHero
        file="Services"
        eyebrow="Capabilities"
        title={pillar.title}
        lede={pillar.intro}
      />

      <main>
        <section className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            {/* Banner. Source is 4:3; the band center-crops via object-cover. */}
            {showBanner && (
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl md:aspect-[21/9]">
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1440px) 1344px, 92vw"
                  className="object-cover"
                />
                <span className="absolute right-5 bottom-5 size-[clamp(44px,5vw,72px)] text-white/70 mix-blend-overlay">
                  <PillarMotif slug={pillar.slug} />
                </span>
              </div>
            )}

            {/* Services. Two balanced tracks up top, then the deliverables run
                the full width — otherwise the left track empties out under a
                tall description, once per service. */}
            <p
              className={cn(
                "font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase",
                showBanner && "mt-[clamp(40px,5vw,72px)]"
              )}
            >
              Our capabilities
            </p>
            <div className="mt-5 flex flex-col">
              {pillar.services.map((service, i) => {
                const Icon = service.icon;
                const proof = service.proof ? getProject(service.proof) : undefined;
                const startsGroup = service.group && service.group !== pillar.services[i - 1]?.group;
                return (
                  <Reveal key={service.slug} delay={Math.min(i * 0.06, 0.24)}>
                    {startsGroup && (
                      <p className="text-orange mt-[clamp(28px,3vw,44px)] mb-4 font-mono text-[11px] tracking-[0.14em] uppercase">
                        {service.group}
                      </p>
                    )}
                    <article
                      id={service.slug}
                      className="scroll-mt-24 border-t border-[#E4E4E1] py-[clamp(32px,3.8vw,56px)] last:border-b"
                    >
                      <div className="grid grid-cols-1 gap-x-[clamp(32px,5vw,80px)] gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
                        <div className="min-w-0">
                          <h2 className="flex items-start gap-3.5 text-[clamp(19px,1.9vw,26px)] leading-[1.2] font-semibold tracking-[-0.02em]">
                            <span className="mt-1 inline-flex flex-none text-gray-500">
                              <Icon size={20} strokeWidth={2} />
                            </span>
                            <span className="text-balance">{service.title}</span>
                          </h2>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-[#ECECEA] px-2.5 py-1 text-[11px] text-gray-700"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="min-w-0">
                          <p className="text-[clamp(15px,1.2vw,17px)] leading-[1.7] text-gray-700">
                            {service.long}
                          </p>
                          {proof && (
                            <Link
                              href={`/blog/${proof.slug}`}
                              className="hover:text-ink mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-gray-600 uppercase underline-offset-4 transition-colors duration-500 hover:underline"
                            >
                              Proof: {proof.name}
                              <ArrowUpRight className="size-3.5" strokeWidth={2} />
                            </Link>
                          )}
                        </div>
                      </div>

                      <ul className="mt-[clamp(24px,2.6vw,36px)] grid grid-cols-1 gap-x-[clamp(20px,2.4vw,40px)] gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
                        {service.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2.5 border-t border-gray-200 pt-3 text-[13px] leading-snug text-gray-600"
                          >
                            <span className="text-orange mt-px font-mono text-[11px]">+</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {!pillar.why && (
              <Reveal>
                <div className="mt-[clamp(36px,4vw,56px)] flex">
                  <CtaLink href="/contact" variant="dark">
                    {`Talk to us about ${pillar.title}`}
                  </CtaLink>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* Capabilities first, then the work that proves them. */}
        {isSoftware && <ProjectsShowcase />}

        {pillar.platform && <PlatformFeatures platform={pillar.platform} />}

        {pillar.outcomes && (
          <section className="bg-ink relative overflow-hidden py-[clamp(64px,7.5vw,112px)] text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 85% 0%, rgba(61,92,255,0.2), transparent 55%), radial-gradient(ellipse at 0% 100%, rgba(155,77,255,0.12), transparent 50%)",
              }}
            />
            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-x-[clamp(40px,5vw,96px)] gap-y-12 px-[clamp(20px,3.4vw,48px)] lg:grid-cols-[1fr_1.15fr]">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
                  {pillar.outcomes.label}
                </p>
                <Reveal>
                  <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance">
                    {pillar.outcomes.heading}
                  </h2>
                </Reveal>
                {pillar.outcomes.intro && (
                  <Reveal delay={0.05}>
                    <p className="mt-5 max-w-[560px] text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-white/70">
                      {pillar.outcomes.intro}
                    </p>
                  </Reveal>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pillar.outcomes.items.map((item, i) => (
                  <Reveal key={item.title} delay={0.05 + i * 0.05}>
                    <div className="relative h-full rounded-xl border border-white/10 bg-white/[0.03] p-6">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-4 -top-px h-px"
                        style={{ background: "linear-gradient(90deg, transparent, #3D5CFF, #9B4DFF, transparent)" }}
                      />
                      <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{item.title}</h3>
                      {item.body && (
                        <p className="mt-2 text-sm leading-relaxed text-white/65">{item.body}</p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {pillar.why && (
          <section className="bg-white py-[clamp(56px,6.5vw,96px)]">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-x-[clamp(40px,5vw,96px)] gap-y-8 px-[clamp(20px,3.4vw,48px)] lg:grid-cols-[1fr_1.15fr]">
              <Reveal>
                <h2 className="text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.1] font-medium tracking-[-0.025em]">
                  {pillar.whyHeading ?? "Why IntaGrit?"}
                </h2>
              </Reveal>
              <div>
                <Reveal delay={0.05}>
                  <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">{pillar.why}</p>
                </Reveal>
                <Reveal delay={0.15}>
                  <div className="mt-8 flex">
                    <CtaLink href="/contact" variant="dark">
                      {pillar.whyCta ?? "Talk to our team"}
                    </CtaLink>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        )}

        {/* Move between practices without going back to the index. */}
        <nav
          aria-label="Practices"
          className="bg-[#F5F5F5] py-[clamp(40px,5vw,72px)]"
        >
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="mb-6 flex justify-between gap-4 border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
              <span>More practices</span>
              <Link href="/services" className="hover:text-ink transition-colors duration-300">
                All practices
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { p: prev, dir: "Previous" as const },
                { p: next, dir: "Next" as const },
              ].map(({ p, dir }) => (
                <Link
                  key={dir}
                  href={`/services/${p.slug}`}
                  className="group hover:border-ink flex items-center justify-between gap-4 rounded-2xl border border-gray-300 bg-white px-6 py-5 transition-colors duration-500"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.14em] text-gray-500 uppercase">
                      {dir}
                    </span>
                    <span className="group-hover:text-orange mt-1.5 block text-[clamp(15px,1.3vw,18px)] font-semibold tracking-[-0.015em] transition-colors duration-300">
                      {p.title}
                    </span>
                  </span>
                  {dir === "Previous" ? (
                    <ArrowLeft className="size-5 flex-none text-gray-400 transition-transform duration-500 group-hover:-translate-x-1" />
                  ) : (
                    <ArrowRight className="size-5 flex-none text-gray-400 transition-transform duration-500 group-hover:translate-x-1" />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <CtaBand />
      </main>

      <Footer />
    </>
  );
}
