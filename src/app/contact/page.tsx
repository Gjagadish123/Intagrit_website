import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Footer } from "@/components/sections/cta-footer";
import { EMAIL, OFFICES, PHONES } from "@/lib/contact";
import { og } from "@/lib/seo";
import { PILLARS } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact IntaGrit Technology about SAP, analytics, security, integration, software, AI, and DevOps projects. Send a message, email, or call our team.",
  alternates: { canonical: "/contact" },
  openGraph: og(
    "Contact — IntaGrit Technology",
    "Let's talk about your next project. Send a message, email, or call our team.",
    "/contact"
  ),
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        file="Contact — Start a project"
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s talk about
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            your next project.
          </>
        }
      />

      <main>
      <section className="bg-white py-[clamp(56px,6.5vw,96px)]">
        <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
          <div className="grid grid-cols-1 gap-x-[clamp(48px,6vw,112px)] gap-y-14 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="mb-6 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                  Reach us
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="mb-8 flex">
                  <CtaLink href={`mailto:${EMAIL}`} variant="orange">
                    {EMAIL}
                  </CtaLink>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="flex flex-col">
                  {PHONES.map((phone) => (
                    <li
                      key={phone.e164}
                      className="flex items-center gap-3.5 border-t border-gray-200 py-4 text-sm text-gray-700"
                    >
                      <Phone className="size-4 shrink-0 text-gray-400" strokeWidth={2} />
                      <a href={`tel:${phone.e164}`} className="transition-colors hover:text-orange">
                        {phone.display}
                      </a>
                      <span className="text-gray-400">{phone.label}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-3.5 border-t border-gray-200 py-4 text-sm text-gray-700">
                    <Mail className="size-4 shrink-0 text-gray-400" strokeWidth={2} />
                    Briefs, decks, and half-formed ideas all welcome — send what you have.
                  </li>
                  <li className="flex items-center gap-3.5 border-t border-b border-gray-200 py-4 text-sm text-gray-700">
                    <Clock className="size-4 shrink-0 text-gray-400" strokeWidth={2} />
                    IST (UTC+5:30) — we overlap with EU mornings and US evenings.
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-10">
                  <p className="mb-5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                    Our locations
                  </p>
                  <ul className="grid gap-6 sm:grid-cols-2">
                    {OFFICES.map((office) => (
                      <li key={office.label} className="border-t border-gray-200 pt-4">
                        <p className="mb-2 flex items-center gap-2 text-[13px] font-semibold tracking-[-0.01em]">
                          <MapPin className="size-3.5 text-gray-400" strokeWidth={2} />
                          {office.label}
                        </p>
                        <address className="text-sm leading-relaxed text-gray-600 not-italic">
                          {office.lines.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </address>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-[440px] text-sm leading-relaxed text-gray-500">
                  If your timeline is urgent, say so in your message and we will prioritise it.
                </p>
              </Reveal>
            </div>

            <Reveal className="order-first">
              <ContactForm options={PILLARS.map((pillar) => pillar.title)} />
            </Reveal>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </>
  );
}
