import type { ReactNode } from "react";

import { SplitHeading } from "@/components/motion/split-heading";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

/**
 * The "ledger" header every section opens with: hairline rule + mono file
 * annotations, numbered orb + badge pill, then the section headline.
 */
export function SectionIntro({
  index,
  total = "06",
  label,
  badge,
  title,
  lede,
  dark = false,
  className,
}: {
  index: string;
  total?: string;
  label: string;
  badge: string;
  title?: ReactNode;
  lede?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  const num = String(parseInt(index, 10));
  return (
    <div className={className}>
      <div
        className={cn(
          "mb-[clamp(48px,7vw,88px)] flex justify-between gap-4 border-t pt-3.5 font-mono text-[11px] tracking-[0.14em] uppercase",
          dark ? "border-white/15 text-white/55" : "border-[#D9D9D6] text-gray-600"
        )}
      >
        <span>IntaGrit&reg; Technology</span>
        <span>
          {index} / {total} — {label}
        </span>
      </div>

      <Reveal>
        <div className="mb-[clamp(24px,3vw,32px)] flex items-center gap-2.5">
          <span
            className={cn(
              "grid size-[clamp(24px,2vw,28px)] place-items-center rounded-full text-[clamp(11px,0.9vw,12px)] font-semibold",
              dark ? "from-brand-blue to-violet bg-linear-to-br text-white" : "bg-ink text-white"
            )}
          >
            {num}
          </span>
          <span
            className={cn(
              "rounded-full border px-[clamp(12px,1.2vw,16px)] py-[clamp(4px,0.5vw,6px)] text-[clamp(12px,1vw,13px)] font-medium",
              dark ? "border-white/20 text-white" : "border-gray-300 text-ink"
            )}
          >
            {badge}
          </span>
        </div>
      </Reveal>

      {/* No text-wrap:balance here — it fights SplitText's line measurement. */}
      {title != null && (
        <SplitHeading
          delay={0.05}
          className={cn(
            "max-w-[1020px] text-[clamp(1.9rem,4.6vw,3.7rem)] leading-[1.1] font-medium tracking-[-0.025em]",
            dark && "text-white"
          )}
        >
          {title}
        </SplitHeading>
      )}

      {lede && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "mt-5 max-w-[640px] text-[clamp(15px,1.15vw,17px)] leading-[1.65]",
              dark ? "text-white/70" : "text-gray-600"
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
