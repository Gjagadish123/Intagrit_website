import type { Metadata } from "next";
import Image from "next/image";
import { BarChart3, Handshake, Search, Settings2, Target } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { MarqueeSection } from "@/components/sections/marquee-section";
import { NumberTicker } from "@/components/ui/number-ticker";
import { FOUNDED_YEAR, YEARS_IN_BUSINESS } from "@/lib/contact";
import { og } from "@/lib/seo";

const DESCRIPTION =
  "IntaGrit Technology is a trusted technology partner specializing in SAP solutions, cybersecurity services, IT workforce solutions, and integration services, helping organizations achieve scalability, resilience, and operational excellence.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: og("About | IntaGrit Technology", DESCRIPTION, "/about"),
};

const VALUES = [
  {
    title: "Integrity",
    body: "We uphold transparency, honesty, and ethical practices in every part of our business. Trust is at the core of every relationship we build.",
  },
  {
    title: "Customer-centric approach",
    body: "Our clients' needs come first. We tailor our solutions to their unique requirements, ensuring their success and satisfaction.",
  },
  {
    title: "Innovation",
    body: "We embrace the latest technologies and creative thinking to provide cutting-edge solutions that drive business growth.",
  },
  {
    title: "Excellence",
    body: "We strive for the highest standards of quality, ensuring that every project is delivered on time and with exceptional results.",
  },
  {
    title: "Collaboration",
    body: "We believe in teamwork and work closely with our clients to deliver effective, integrated solutions.",
  },
  {
    title: "Continuous improvement",
    body: "We are always learning and evolving, improving our skills and processes to stay ahead in a rapidly changing world.",
  },
];

const PROCESS = [
  { icon: Search, title: "Discover", body: "We dive deep into your goals and challenges." },
  { icon: Target, title: "Design", body: "We create tailored strategies to meet your objectives." },
  { icon: Settings2, title: "Implement", body: "We execute solutions seamlessly and effectively." },
  {
    icon: BarChart3,
    title: "Monitor",
    body: "We ensure performance and adaptability through continuous evaluation.",
  },
  { icon: Handshake, title: "Support", body: "We offer ongoing assistance to secure long-term success." },
];

const REASONS = [
  {
    title: "Expertise across diverse domains",
    body: "With extensive experience in SAP solutions, cybersecurity, and data integration, we bring a wealth of knowledge to every engagement, so you receive the best solution for your needs.",
  },
  {
    title: "Client-centric approach",
    body: "We prioritize your needs and objectives, working closely with you to understand your challenges and deliver customized solutions that drive success.",
  },
  {
    title: "Proven track record",
    body: "Our history of successful project deliveries shows our commitment to quality and excellence, and to meeting or exceeding client expectations.",
  },
  {
    title: "Flexible delivery models",
    body: "Remote, hybrid, and on-site options give you the flexibility you need while keeping collaboration effective.",
  },
  {
    title: "Focus on innovation",
    body: "We embrace the latest technologies and methodologies to help your business stay ahead in an ever-evolving digital landscape.",
  },
  {
    title: "Comprehensive support",
    body: "Our partnership doesn't end at project completion. We provide ongoing support and guidance for sustained success and value.",
  },
  {
    title: "Commitment to continuous improvement",
    body: "We keep refining our processes and methods to improve service delivery and customer satisfaction.",
  },
];

const STATS = [
  { value: 35, suffix: "+", label: "Products shipped", note: "Across web, mobile & AI" },
  { value: YEARS_IN_BUSINESS, suffix: " yrs", label: "In business", note: `Founded ${FOUNDED_YEAR}` },
  { value: 40, suffix: "%", label: "Ops cost cut", note: "Via AI automation" },
  { value: 100, suffix: "%", label: "On-time delivery", note: "Delivered as committed" },
] as const;

function Ledger({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-[clamp(32px,4vw,56px)] border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
      {children}
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        file="About · IntaGrit"
        eyebrow="About us"
        title={
          <>
            Effective. Connected.
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            Productive.
          </>
        }
        lede="We find effective ways to connect our customers with SAP, so their business becomes more productive."
      />

      <main>
        <section className="bg-white py-[clamp(56px,6.5vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="grid grid-cols-1 gap-x-[clamp(40px,5vw,96px)] gap-y-6 lg:grid-cols-[220px_1fr]">
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                  Who we are
                </p>
              </Reveal>
              <div className="flex max-w-[780px] flex-col gap-5">
                <Reveal>
                  <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">
                    IntaGrit Technology is an enterprise technology partner with deep expertise in SAP.
                    We help organizations design, build, integrate, and secure the systems their
                    business depends on. Our work spans SAP Business Technology Platform, SAP Analytics
                    Cloud, SAP Ariba, and SAP Integration, together with cyber security, custom software
                    development, AI automation, DevOps, and IT workforce services.
                  </p>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">
                    Every engagement begins with a clear understanding of the business problem. We apply
                    proven delivery methods and the right technology to solve it, and we stay accountable
                    until the solution runs reliably in production. The result is systems that help our
                    clients scale with confidence, operate securely, and stay competitive in their
                    markets.
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.7] text-gray-800">
                    Beyond SAP, our engineering team delivers custom software and AI-powered solutions
                    that drive business innovation. We develop scalable web and mobile applications,
                    enterprise platforms, and intelligent business tools using modern technologies. From
                    workflow automation and document intelligence to AI-driven knowledge solutions, we
                    help organizations streamline operations, enhance productivity, and adapt to evolving
                    business needs.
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
            <Ledger>Our values</Ledger>
            <div className="grid grid-cols-1 gap-x-[clamp(24px,3vw,48px)] gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {VALUES.map((value, i) => (
                <Reveal key={value.title} delay={(i % 3) * 0.08}>
                  <div className="relative border-t border-gray-300 pt-6">
                    <span aria-hidden="true" className="bg-orange absolute top-[-1px] left-0 h-[2px] w-9" />
                    <h2 className="text-[18px] font-semibold tracking-[-0.01em]">{value.title}</h2>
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
          </div>
        </section>

        <section id="how-we-work" className="scroll-mt-24 bg-white py-[clamp(56px,6.5vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <Ledger>How we work</Ledger>
            <Reveal>
              <h2 className="max-w-[760px] text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance">
                Our working process.
              </h2>
            </Reveal>
            <div className="mt-[clamp(36px,4.5vw,64px)] grid grid-cols-1 gap-x-[clamp(20px,2.4vw,36px)] gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS.map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <div className="relative border-t border-gray-200 pt-6">
                    <span aria-hidden="true" className="bg-orange absolute top-[-1px] left-0 h-[2px] w-9" />
                    <Icon className="size-6 text-gray-500" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.01em]">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink relative overflow-hidden py-[clamp(64px,7.5vw,112px)] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 85% 0%, rgba(61,92,255,0.2), transparent 55%), radial-gradient(ellipse at 0% 100%, rgba(155,77,255,0.12), transparent 50%)",
            }}
          />
          <div className="relative mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <p className="font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
              Why choose IntaGrit
            </p>
            <Reveal>
              <h2 className="mt-5 max-w-[820px] text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance">
                A trusted ally committed to your success.
              </h2>
            </Reveal>
            <div className="mt-[clamp(36px,4.5vw,64px)] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {REASONS.map((reason, i) => (
                <Reveal key={reason.title} delay={(i % 3) * 0.06}>
                  <div className="relative h-full rounded-xl border border-white/10 bg-white/[0.03] p-6">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 -top-px h-px"
                      style={{ background: "linear-gradient(90deg, transparent, #3D5CFF, #9B4DFF, transparent)" }}
                    />
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{reason.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{reason.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-[clamp(64px,7.5vw,112px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <Reveal>
              <p className="max-w-[1000px] text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.25] font-medium tracking-[-0.02em] text-balance">
                At IntaGrit Technology, we don&apos;t just deliver solutions. We build lasting
                partnerships, empowering our clients to thrive in an ever-evolving technological
                landscape.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 max-w-[640px] text-[clamp(15px,1.15vw,17px)] leading-[1.65] text-gray-600">
                Partner with us to transform challenges into opportunities and drive your business
                forward.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-4">
                <CtaLink href="/contact" variant="dark">
                  Partner with us
                </CtaLink>
                <CtaLink href="/services/software-development#projects" variant="ghost">
                  See our work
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
