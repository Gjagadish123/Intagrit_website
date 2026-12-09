"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/reveal";
import { COMPANY_BLURB, EMAIL, OFFICES, PHONES, SOCIALS } from "@/lib/contact";
import { LEGAL_DOCS } from "@/lib/legal";
import { withBase } from "@/lib/site";
import { cn } from "@/lib/utils";

// lucide-react dropped brand/logo glyphs; these three are tiny and stable enough to inline.
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </svg>
  );
}
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.6 10.62 21.13 2h-1.78l-6.53 7.48L7.48 2H1.6l7.9 11.16L1.6 22h1.78l6.9-7.9L15.9 22h5.88l-8.18-11.38Zm-2.44 2.8-.8-1.12L4 3.3h2.73l5.13 7.18.8 1.12 6.67 9.33h-2.73l-5.44-7.6Z" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, (p: { className?: string }) => React.ReactElement> = {
  LinkedIn: LinkedinIcon,
  X: XIcon,
  Facebook: FacebookIcon,
};

/** Copies EMAIL to the clipboard and flashes "Copied ✓" for ~2s. */
function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return { copied, copy };
}

export function CtaBand() {
  const { copied, copy } = useCopyEmail();

  return (
    <section
      id="contact"
      data-screen-label="Contact"
      className="relative grid min-h-[78svh] content-center overflow-hidden bg-ink py-[clamp(80px,10vw,140px)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 85% 100%, rgba(61,92,255,0.22), transparent 55%), radial-gradient(ellipse at 100% 80%, rgba(155,77,255,0.14), transparent 50%)",
        }}
      />
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(20px,3.4vw,48px)] text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[1000px] text-[clamp(2rem,5.4vw,4.4rem)] leading-[1.06] font-medium tracking-[-0.03em]">
            Have a challenge worth solving?
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            Let&apos;s solve it{" "}
            <AnimatedGradientText
              colorFrom="#3D5CFF"
              colorTo="#9B4DFF"
              speed={0.5}
              className="pr-[0.04em] font-serif text-[1.05em] italic"
            >
              together
            </AnimatedGradientText>
            .
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-[clamp(36px,4.5vw,56px)] flex flex-wrap items-center justify-center gap-4">
            <CtaLink href="/contact" variant="orange">
              Start a project
            </CtaLink>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address info@intagrit.com"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-transparent px-[22px] py-3 text-sm font-medium text-white transition-colors duration-500 hover:border-white/60"
            >
              <Mail className="size-4 shrink-0" strokeWidth={2} />
              <span>{copied ? "Copied ✓" : EMAIL}</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SERVICE_LINKS = [
  { label: "SAP BTP", href: "/services/sap-btp" },
  { label: "SAP Analytics Cloud", href: "/services/sap-analytics-cloud" },
  { label: "SAP Ariba", href: "/services/sap-ariba" },
  { label: "SAP Integration", href: "/services/integration" },
  { label: "Cyber Security", href: "/services/cyber-security" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "AI Automations", href: "/services/ai-automations" },
  { label: "DevOps", href: "/services/devops" },
  { label: "IT Workforce", href: "/services/it-workforce" },
  { label: "All services", href: "/services" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const footLinkClass = "text-sm text-white/75 transition-colors duration-300 hover:text-orange";

export function Footer() {
  return (
    <footer
      data-screen-label="Footer"
      className="border-t border-white/10 bg-ink pt-14 pb-8 text-white"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_.85fr_.85fr_1.2fr_1fr] lg:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            {/* Footer-specific lockup — tighter crop than the header mark,
                transparent ground so it sits on the ink without a plate. */}
            <Image
              src="/footerlogo.png"
              alt="IntaGrit Technology"
              width={226}
              height={137}
              /* ponytail: eager, same reason as the client-logo band — ScrollSmoother
                 transforms #smooth-content, so the viewport never "scrolls" and native
                 lazy-load never fires. A lazy image down here simply never loads. */
              loading="eager"
              className="h-[clamp(58px,5vw,72px)] w-auto"
            />
            <p className="max-w-[42ch] text-[13px] leading-[1.7] text-white/60">
              {COMPANY_BLURB}
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-[18px] text-xs font-semibold tracking-[0.12em] text-white/40 uppercase">
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={withBase(link.href)} className={footLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-[18px] text-xs font-semibold tracking-[0.12em] text-white/40 uppercase">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={withBase(link.href)} className={footLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Locations */}
          <div>
            <h3 className="mb-[18px] text-xs font-semibold tracking-[0.12em] text-white/40 uppercase">
              Our Locations
            </h3>
            <ul className="flex flex-col gap-5">
              {OFFICES.map((office) => (
                <li key={office.label} className="flex gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-white/40" strokeWidth={2} />
                  <address className="text-sm leading-relaxed text-white/75 not-italic">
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

          {/* Contact */}
          <div>
            <h3 className="mb-[18px] text-xs font-semibold tracking-[0.12em] text-white/40 uppercase">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              {PHONES.map((phone) => (
                <li key={phone.e164}>
                  <a
                    href={`tel:${phone.e164}`}
                    className={cn(footLinkClass, "inline-flex items-center gap-2.5")}
                  >
                    <Phone className="size-4 shrink-0 text-white/40" strokeWidth={2} />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className={cn(footLinkClass, "inline-flex items-center gap-2.5")}
                >
                  <Mail className="size-4 shrink-0 text-white/40" strokeWidth={2} />
                  {EMAIL}
                </a>
              </li>
              {SOCIALS.map(({ label, href }) => {
                const Icon = SOCIAL_ICONS[label];
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(footLinkClass, "inline-flex items-center gap-2.5")}
                    >
                      <Icon className="size-4" />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-[clamp(48px,6vw,80px)] [-webkit-text-stroke:1px_rgba(255,255,255,0.16)] text-center text-[clamp(3.2rem,12.5vw,11.5rem)] leading-[0.82] font-bold tracking-[-0.02em] whitespace-nowrap text-transparent select-none"
        >
          INTAGRIT
        </div>

        <div className="mt-[clamp(24px,3vw,40px)] flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/40">
            <span>© 2026 IntaGrit Technology Private Limited.</span>
            {LEGAL_DOCS.map((doc) => (
              <a
                key={doc.slug}
                href={withBase(`/${doc.slug}`)}
                className="transition-colors duration-300 hover:text-white/75"
              >
                {doc.shortTitle}
              </a>
            ))}
          </p>
          {/* <p className="group cursor-default text-xs text-white/40">
            Crafted with Claude{" "}
            <span className="transition-colors duration-300 group-hover:bg-linear-to-r group-hover:from-[#3D5CFF] group-hover:to-[#9B4DFF] group-hover:bg-clip-text group-hover:text-transparent">
              Fable 5
            </span>
          </p> */}
        </div>
      </div>
    </footer>
  );
}
