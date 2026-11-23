import Link from "next/link";

import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Footer } from "@/components/sections/cta-footer";
import { EMAIL } from "@/lib/contact";
import { LEGAL_DOCS, type LegalDoc } from "@/lib/legal";

/**
 * Shared layout for the policy pages. Narrow measure, numbered sections, and a
 * sibling-policy footer so the legal set is navigable without the site footer.
 */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  const others = LEGAL_DOCS.filter((d) => d.slug !== doc.slug);

  return (
    <>
      <PageHero
        file={`Legal — Last updated ${doc.updated}`}
        eyebrow="Legal"
        title={doc.title}
        lede={doc.description}
      />

      <main>
        <section className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <div className="grid gap-x-[clamp(32px,5vw,88px)] gap-y-10 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
              {/* Section index — sticky on desktop, inline on mobile. */}
              <nav aria-label="On this page" className="lg:sticky lg:top-8 lg:self-start">
                <p className="mb-4 border-t border-gray-300 pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                  On this page
                </p>
                <ol className="flex flex-col gap-2.5">
                  {doc.sections.map((s, i) => (
                    <li key={s.heading} className="flex gap-3">
                      <span className="font-mono text-[11px] text-gray-400 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${slugify(s.heading)}`}
                        className="hover:text-orange text-[13px] leading-snug text-gray-600 transition-colors duration-300"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="min-w-0">
                {doc.intro && (
                  <Reveal>
                    <p className="mb-10 max-w-[68ch] text-[clamp(16px,1.25vw,18px)] leading-[1.7] text-gray-700">
                      {doc.intro}
                    </p>
                  </Reveal>
                )}

                {doc.sections.map((section, i) => (
                  <Reveal key={section.heading} delay={Math.min(i * 0.04, 0.2)}>
                    <section
                      id={slugify(section.heading)}
                      className="scroll-mt-24 border-t border-gray-200 py-[clamp(26px,3vw,40px)] first:border-t-0 first:pt-0"
                    >
                      <h2 className="flex items-baseline gap-4 text-[clamp(18px,1.8vw,24px)] leading-[1.25] font-semibold tracking-[-0.02em]">
                        <span className="text-orange font-mono text-[12px] tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {section.heading}
                      </h2>
                      {section.body?.map((p) => (
                        <p
                          key={p}
                          className="mt-4 max-w-[68ch] text-[clamp(15px,1.15vw,16px)] leading-[1.75] text-gray-700"
                        >
                          {p}
                        </p>
                      ))}
                      {section.list && (
                        <ul className="mt-4 flex max-w-[68ch] flex-col gap-2.5">
                          {section.list.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-[clamp(15px,1.15vw,16px)] leading-[1.6] text-gray-700"
                            >
                              <span className="text-orange mt-1 font-mono text-[11px]">+</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  </Reveal>
                ))}

                <Reveal>
                  <section
                    id="contact-us"
                    className="scroll-mt-24 border-t border-gray-200 pt-[clamp(26px,3vw,40px)]"
                  >
                    <h2 className="text-[clamp(18px,1.8vw,24px)] font-semibold tracking-[-0.02em]">
                      Questions about this policy?
                    </h2>
                    <p className="mt-4 max-w-[68ch] text-[clamp(15px,1.15vw,16px)] leading-[1.75] text-gray-700">
                      Write to{" "}
                      <a
                        href={`mailto:${EMAIL}`}
                        className="text-orange underline underline-offset-4"
                      >
                        {EMAIL}
                      </a>{" "}
                      and we&apos;ll get back to you.
                    </p>
                    <div className="mt-7 flex">
                      <CtaLink href="/contact" variant="dark">
                        Contact us
                      </CtaLink>
                    </div>
                  </section>
                </Reveal>

                {others.length > 0 && (
                  <div className="mt-[clamp(40px,5vw,72px)] border-t border-gray-200 pt-6">
                    <p className="mb-4 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                      Other policies
                    </p>
                    <ul className="flex flex-wrap gap-3">
                      {others.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/${d.slug}`}
                            className="hover:border-ink inline-flex rounded-full border border-gray-300 px-4 py-2 text-[13px] transition-colors duration-300"
                          >
                            {d.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
