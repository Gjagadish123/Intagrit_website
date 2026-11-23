import type { Metadata } from "next";
import Link from "next/link";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { Footer } from "@/components/sections/cta-footer";
import { PILLARS } from "@/lib/services";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page does not exist. Here are the ways back into the site.",
  robots: { index: false, follow: false },
};

/**
 * Without this file Next ships its bare built-in 404 — no header, no footer, no
 * main landmark. That was a dead end here for a specific reason: the only nav in
 * the layout is the sticky one, which renders `inert` + `aria-hidden` until you
 * scroll past 160px, and the default 404 is too short to scroll. Every control
 * on the page was unreachable. PageHero renders the inline (non-sticky) header,
 * so navigation works immediately.
 */
export default function NotFound() {
  return (
    <>
      <PageHero
        file="Error 404"
        eyebrow="Page not found"
        title={
          <>
            That page
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            doesn&apos;t exist.
          </>
        }
        lede="The link may be out of date, or the address mistyped. Everything below is a way back in."
      />

      <main>
        <section className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="flex flex-wrap gap-4">
              <CtaLink href="/" variant="dark">
                Back to home
              </CtaLink>
              <CtaLink href="/contact" variant="orange">
                Contact us
              </CtaLink>
            </div>

            <p className="mt-[clamp(40px,5vw,72px)] border-t border-gray-200 pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
              Our practices
            </p>
            <ul className="mt-5 grid gap-x-[clamp(24px,3vw,48px)] gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/services/${pillar.slug}`}
                    className="hover:text-orange text-[clamp(15px,1.3vw,17px)] transition-colors duration-300"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
