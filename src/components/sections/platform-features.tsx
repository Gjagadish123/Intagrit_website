import { Reveal } from "@/components/reveal";
import type { Pillar } from "@/lib/services";

/**
 * A platform's own features on a practice page (e.g. SAP Integration Suite on
 * Integration): ledger label, heading and intro, then one card per feature
 * with its sub-points. Sits between the services list and the dark outcomes
 * band, on the light grey that separates the two.
 */
export function PlatformFeatures({ platform }: { platform: NonNullable<Pillar["platform"]> }) {
  return (
    <section className="bg-[#F5F5F5] py-[clamp(56px,6.5vw,104px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <div className="mb-[clamp(32px,4vw,56px)] border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
          {platform.label}
        </div>

        <Reveal>
          <h2 className="max-w-[960px] text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance">
            {platform.heading}
          </h2>
        </Reveal>
        {platform.intro && (
          <Reveal delay={0.05}>
            <p className="mt-5 max-w-[760px] text-[clamp(15px,1.15vw,17px)] leading-[1.65] text-gray-600">
              {platform.intro}
            </p>
          </Reveal>
        )}

        <div className="mt-[clamp(36px,4.5vw,64px)] grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {platform.items.map((item, i) => (
            // Reveal is the grid child, so h-full lives here for equal-height cards.
            <Reveal key={item.title} delay={(i % 3) * 0.06} className="h-full">
              <article className="relative h-full rounded-2xl border border-gray-200 bg-white p-[clamp(20px,2vw,28px)]">
                <span aria-hidden="true" className="bg-orange absolute top-[-1px] left-[clamp(20px,2vw,28px)] h-[2px] w-9" />
                <p className="font-mono text-[11px] tracking-[0.12em] text-gray-500">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[clamp(18px,1.5vw,21px)] leading-[1.2] font-semibold tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">{item.body}</p>
                <ul className="mt-5 flex flex-col gap-3.5 border-t border-gray-200 pt-4">
                  {item.points.map((point) => (
                    <li key={point.title} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-orange mt-px font-mono text-[11px]">
                        +
                      </span>
                      <span className="text-[13px] leading-snug">
                        <span className="text-ink block font-medium">{point.title}</span>
                        <span className="mt-0.5 block text-gray-600">{point.body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
