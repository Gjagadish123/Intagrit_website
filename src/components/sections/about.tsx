import Image from "next/image";

import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { NumberTicker } from "@/components/ui/number-ticker";
import { COMPANY_BLURB, YEARS_IN_BUSINESS } from "@/lib/contact";
import { cn } from "@/lib/utils";

const STATS = [
  { value: 35, suffix: "+", label: "Products shipped", note: "Across web, mobile & AI" },
  { value: YEARS_IN_BUSINESS, suffix: " yrs", label: "In business", note: "Average client tenure 2+" },
  { value: 40, suffix: "%", label: "Ops cost cut", note: "Via AI automation" },
  { value: 100, suffix: "%", label: "On-time delivery", note: "Weekly demo cadence" },
] as const;

export function About() {
  return (
    <section
      id="about"
      data-screen-label="About"
      className="overflow-hidden bg-white pt-[clamp(64px,8vw,128px)] pb-[clamp(48px,6.5vw,96px)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <SectionIntro
          index="01"
          label="Studio"
          badge="Introducing IntaGrit"
          title="An engineering studio with product instincts, delivering outcomes — not just code."
        />

        <div className="mt-[clamp(48px,7.5vw,112px)] grid grid-cols-1 items-stretch gap-[clamp(24px,2.2vw,32px)] lg:grid-cols-[26%_1fr_48%] lg:items-end">
          <Reveal>
            <div data-speed="0.92" className="relative aspect-[438/346] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-architecture-session.webp"
                alt="Three IntaGrit consultants working through a system architecture diagram on a glass wall"
                fill
                sizes="(max-width: 1024px) 100vw, 26vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-7 self-start pb-1">
              <p className="text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-gray-800">
                {COMPANY_BLURB}
              </p>
              <div className="flex">
                <CtaLink href="/about" variant="orange">
                  About our studio
                </CtaLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div data-speed="1.08" className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-studio-floor.webp"
                alt="The IntaGrit delivery floor, engineers working across dual monitors under exposed services"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-[clamp(64px,7vw,96px)] grid grid-cols-2 gap-y-10 border-t border-gray-200 pt-8 lg:grid-cols-4 lg:gap-y-0">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div
                className={cn(
                  i % 2 === 1 && "border-l border-gray-200 pl-[clamp(20px,3vw,36px)]",
                  "lg:border-l lg:border-gray-200 lg:pl-[clamp(20px,2.4vw,36px)]",
                  i === 0 && "lg:border-l-0 lg:pl-0"
                )}
              >
                <p className="font-mono text-[11px] tracking-[0.12em] text-gray-600 uppercase">
                  {stat.label}
                </p>
                <p className="mt-3 text-[clamp(2.6rem,5.2vw,4.2rem)] leading-none font-medium tracking-[-0.03em]">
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
      </div>
    </section>
  );
}
