import type { Metadata } from "next";
import Image from "next/image";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { MarqueeSection } from "@/components/sections/marquee-section";
import { NumberTicker } from "@/components/ui/number-ticker";
import { FOUNDED_YEAR, YEARS_IN_BUSINESS } from "@/lib/contact";
import { og } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description:
    `IntaGrit Technology is a Hyderabad-based engineering studio founded in ${FOUNDED_YEAR} — senior engineers building custom software, mobile apps, and AI automations for companies that keep them for years.`,
  alternates: { canonical: "/about" },
  openGraph: og(
    "About — IntaGrit Technology",
    `A Hyderabad-based engineering studio founded in ${FOUNDED_YEAR} — senior engineers, weekly demos, outcomes over output.`,
    "/about"
  ),
};

const VALUES = [
  {
    num: "01",
    title: "Research before code",
    body: "We learn your domain before we open an editor. The best architecture decisions are made in workshops, not in pull requests.",
  },
  {
    num: "02",
    title: "Senior engineers only",
    body: "No bait-and-switch staffing. The people on the discovery call are the people in your repository.",
  },
  {
    num: "03",
    title: "Weekly demos, honest estimates",
    body: "Every Friday you see working software. When something slips, you hear it from us first — with a plan.",
  },
  {
    num: "04",
    title: "Outcomes over output",
    body: "We measure ourselves on the ops cost you cut and the revenue you unlock — not the tickets we close.",
  },
];

const STATS = [
  { value: 35, suffix: "+", label: "Products shipped", note: "Across web, mobile & AI" },
  { value: YEARS_IN_BUSINESS, suffix: " yrs", label: "In business", note: `Founded ${FOUNDED_YEAR}, Hyderabad` },
  { value: 40, suffix: "%", label: "Ops cost cut", note: "Via AI automation" },
  { value: 100, suffix: "%", label: "On-time delivery", note: "Weekly demo cadence" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        file="About — Studio"
        eyebrow={`Since ${FOUNDED_YEAR} · Hyderabad, India`}
        title={
          <>
            An engineering studio
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            with product instincts.
          </>
        }
        lede="IntaGrit exists for one kind of client: the growing company that needs software to run its business — and a partner who treats that business like their own."
      />

      <main>
      <section className="bg-white py-[clamp(56px,6.5vw,96px)]">
        <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
          <div className="grid grid-cols-1 gap-x-[clamp(40px,5vw,96px)] gap-y-6 lg:grid-cols-[220px_1fr]">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                The studio
              </p>
            </Reveal>
            <div className="flex max-w-[780px] flex-col gap-5">
              <Reveal>
                <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">
                  We started in {FOUNDED_YEAR} with a simple observation: most agencies ship code, hand over a
                  repository, and disappear. The companies we admired needed something else — an
                  engineering team that embeds, learns the domain, and stays accountable for what the
                  software actually does to the business.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">
                  {YEARS_IN_BUSINESS} years later, that&apos;s still the whole model. Gyms run their memberships on
                  our platforms. Hospitals coordinate surgical logistics through our systems. A
                  district government tracks public works on maps we built. And since 2023, our AI
                  practice has been quietly deleting the repetitive work inside those same
                  operations.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">
                  We stay deliberately small and senior. Every engagement is led by engineers who
                  have shipped and operated production systems — because the expensive mistakes in
                  software are the ones made confidently by people who haven&apos;t.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-[clamp(56px,6vw,88px)] grid grid-cols-1 items-stretch gap-[clamp(20px,2vw,28px)] md:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about-laptop-review.webp"
                  alt="Two IntaGrit colleagues reviewing work together over a laptop"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about-meeting-room.webp"
                  alt="A glass-walled IntaGrit meeting room at dusk, whiteboard still marked up from the day"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-[clamp(56px,6.5vw,96px)]">
        <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
          <div className="mb-[clamp(32px,4vw,56px)] flex justify-between gap-4 border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
            <span>Operating principles</span>
            <span>How we stay worth keeping</span>
          </div>
          <div className="grid grid-cols-1 gap-x-[clamp(24px,3vw,48px)] gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <Reveal key={value.num} delay={i * 0.08}>
                <div className="border-t border-gray-300 pt-6">
                  <p className="text-orange font-mono text-[11px]">{value.num}</p>
                  <h2 className="mt-3 text-[18px] font-semibold tracking-[-0.01em]">{value.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-[clamp(56px,6vw,88px)] grid grid-cols-2 gap-y-10 border-t border-gray-300 pt-8 lg:grid-cols-4 lg:gap-y-0">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div
                  className={
                    i % 2 === 1
                      ? "border-l border-gray-300 pl-[clamp(20px,3vw,36px)] lg:pl-[clamp(20px,2.4vw,36px)]"
                      : i === 0
                        ? ""
                        : "lg:border-l lg:border-gray-300 lg:pl-[clamp(20px,2.4vw,36px)]"
                  }
                >
                  <p className="font-mono text-[11px] tracking-[0.12em] text-gray-600 uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none font-medium tracking-[-0.03em]">
                    <NumberTicker value={stat.value} />
                    <span className={stat.suffix === " yrs" ? "text-[0.5em] font-medium" : undefined}>
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-2.5 text-[13px] text-gray-500">{stat.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-[clamp(40px,4.5vw,64px)] flex">
              <CtaLink href="/services/software-development#projects" variant="dark">
                See the work this produces
              </CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      <MarqueeSection />
      <CtaBand />
      </main>
      <Footer />
    </>
  );
}
