import type { ReactNode } from "react";

import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

/**
 * Shared header block for subpages: nav + ledger annotation + oversized title.
 * Mirrors the home hero's canvas and type without repeating its backdrop.
 */
export function PageHero({
  file,
  eyebrow,
  title,
  lede,
}: {
  file: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <header className="bg-[#EFEFEF]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,3.4vw,48px)] pt-[clamp(48px,6vw,88px)] pb-[clamp(48px,6vw,80px)]">
        <div className="mb-[clamp(32px,4.5vw,64px)] flex justify-between gap-4 border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
          <span>IntaGrit&reg; Technology</span>
          <span>{file}</span>
        </div>
        <Reveal>
          <p className="mb-[clamp(16px,2vw,24px)] text-[clamp(13px,1vw,14px)] font-medium tracking-[0.06em] text-gray-700">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="max-w-[1120px] text-[clamp(2.2rem,6.4vw,4.6rem)] leading-[1.06] font-medium tracking-[-0.03em]">
            {title}
          </h1>
        </Reveal>
        {lede && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[620px] text-[clamp(15px,1.15vw,17px)] leading-[1.65] text-gray-600">
              {lede}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
