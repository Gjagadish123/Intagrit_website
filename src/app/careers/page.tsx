import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { PillarMotif } from "@/components/pillar-motif";
import { Reveal } from "@/components/reveal";
import { Footer } from "@/components/sections/cta-footer";
import { EMAIL } from "@/lib/contact";
import { og } from "@/lib/seo";
import { PILLARS } from "@/lib/services";

const DESCRIPTION =
  "Careers at IntaGrit Technology. We hire consultants, engineers, and specialists across SAP, analytics, cyber security, integration, software, AI, and DevOps. Send us your profile.";

export const metadata: Metadata = {
  title: "Careers",
  description: DESCRIPTION,
  alternates: { canonical: "/careers" },
  openGraph: og("Careers — IntaGrit Technology", DESCRIPTION, "/careers"),
};

const REASONS = [
  {
    title: "Real work from the start",
    body: "You work on systems clients run their business on, from SAP landscapes to custom platforms, not internal demos.",
  },
  {
    title: "Room to grow across practices",
    body: "SAP, analytics, security, integration, software, AI, and DevOps sit under one roof, so there is always more to learn beyond your first role.",
  },
  {
    title: "Senior people around you",
    body: "Engagements are led by people who have shipped and operated production systems, and they review, pair, and explain.",
  },
  {
    title: "Work that gets seen",
    body: "Regular demos put your work in front of the people it is for, so good work is noticed and feedback arrives early.",
  },
];

const STEPS = [
  {
    title: "Apply",
    body: "Send your resume and a few lines about the work you want to do, using the form below or by email.",
  },
  {
    title: "Introductory conversation",
    body: "A relaxed call about your experience, what you are looking for, and how we work.",
  },
  {
    title: "Technical discussion",
    body: "A conversation with the practice you would join, built around real problems rather than puzzles.",
  },
  {
    title: "Offer",
    body: "If it is a fit on both sides, we make an offer and plan your first weeks together.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        file="Careers — Join the team"
        eyebrow="Careers at IntaGrit"
        title={
          <>
            Build the systems
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            businesses run on.
          </>
        }
        lede="We hire consultants, engineers, and specialists who like solving real problems for real clients. If that sounds like you, we would like to hear from you."
      />

      <main>
        <section className="bg-white py-[clamp(56px,6.5vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="grid grid-cols-1 items-end gap-x-[clamp(40px,5vw,96px)] gap-y-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <Reveal>
                  <p className="mb-5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                    Why IntaGrit
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="max-w-[620px] text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance">
                    A place to do the most useful work of your career.
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="mt-8 flex">
                    <CtaLink href="#apply" variant="dark">
                      Apply now
                    </CtaLink>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/about-architecture-session.webp"
                    alt="IntaGrit consultants working through a system architecture diagram on a glass wall"
                    fill
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="mt-[clamp(48px,6vw,88px)] grid grid-cols-1 gap-x-[clamp(24px,3vw,48px)] gap-y-10 md:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((reason, i) => (
                <Reveal key={reason.title} delay={i * 0.06}>
                  <div className="border-t border-gray-300 pt-6">
                    <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{reason.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{reason.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F5F5F5] py-[clamp(56px,6.5vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="mb-[clamp(32px,4vw,56px)] border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
              Teams we hire for
            </div>
            <Reveal>
              <p className="max-w-[640px] text-[clamp(16px,1.3vw,19px)] leading-[1.6] text-gray-700">
                We don&apos;t list fixed openings here. Tell us which team suits your experience and we
                will contact you when a role fits.
              </p>
            </Reveal>

            <ul className="mt-[clamp(32px,4vw,56px)] grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/services/${pillar.slug}`}
                    className="group hover:border-ink flex h-full items-center justify-between gap-4 rounded-2xl border border-gray-300 bg-white px-5 py-5 transition-colors duration-500"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="text-ink/40 group-hover:text-ink/75 size-9 flex-none transition-colors duration-500">
                        <PillarMotif slug={pillar.slug} />
                      </span>
                      <span className="group-hover:text-orange text-[15px] leading-snug font-semibold tracking-[-0.01em] transition-colors duration-300">
                        {pillar.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-4 flex-none text-gray-400 transition-transform duration-500 group-hover:rotate-45"
                      strokeWidth={2}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white py-[clamp(56px,6.5vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="mb-[clamp(32px,4vw,56px)] border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
              How hiring works
            </div>
            <div className="grid grid-cols-1 gap-x-[clamp(24px,3vw,48px)] gap-y-10 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.06}>
                  <div className="relative border-t border-gray-200 pt-6">
                    <span
                      aria-hidden="true"
                      className="bg-orange absolute top-[-1px] left-0 h-[2px] w-9"
                    />
                    <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="apply"
          className="scroll-mt-24 border-t border-gray-200 bg-white pb-[clamp(56px,6.5vw,96px)] pt-[clamp(48px,5vw,72px)]"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-[clamp(48px,6vw,112px)] gap-y-12 px-[clamp(20px,3.4vw,48px)] lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <ContactForm kind="career" options={PILLARS.map((pillar) => pillar.title)} />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="lg:pt-10">
                <p className="mb-5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                  Prefer email?
                </p>
                <p className="max-w-[420px] text-[15px] leading-relaxed text-gray-700">
                  Send your resume to the address below and mention the team you would like to
                  join.
                </p>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("Career application")}`}
                  className="hover:text-orange mt-5 inline-flex items-center gap-2.5 text-[17px] font-medium transition-colors duration-300"
                >
                  <Mail className="size-[18px] text-gray-400" strokeWidth={2} />
                  {EMAIL}
                </a>
                <p className="mt-8 max-w-[420px] border-t border-gray-200 pt-6 text-sm leading-relaxed text-gray-600">
                  A good application tells us what you have built or delivered, the tools you know
                  well, and the kind of work you want to do next.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
