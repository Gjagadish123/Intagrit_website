import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { withBase } from "@/lib/site";
import { cn } from "@/lib/utils";

type CtaVariant = "orange" | "dark" | "white" | "ghost";

const FILLED_STYLES: Record<
  Exclude<CtaVariant, "ghost">,
  { bg: string; fg: string; orbBg: string; orbFg: string }
> = {
  orange: { bg: "#FF6B2C", fg: "#fff", orbBg: "#fff", orbFg: "#FF6B2C" },
  dark: { bg: "#0E1116", fg: "#fff", orbBg: "#fff", orbFg: "#0E1116" },
  white: { bg: "#fff", fg: "#0E1116", orbBg: "#0E1116", orbFg: "#fff" },
};

/**
 * Shared CTA control used across nav/hero/about/AI/CTA-band. Filled variants
 * get a magicui-style shimmer sweep; all variants keep the source design's
 * roll-up text reveal, and filled variants get the circular arrow "orb".
 */
export function CtaLink({
  href,
  variant = "orange",
  children,
  className,
  compact = false,
  onClick,
}: {
  href: string;
  variant?: CtaVariant;
  children: ReactNode;
  className?: string;
  compact?: boolean;
  onClick?: () => void;
}) {
  href = withBase(href);
  if (variant === "ghost") {
    return (
      <a
        href={href}
        onClick={onClick}
        data-magnetic
        className={cn(
          "group inline-flex items-center rounded-full border border-gray-300 bg-transparent px-[22px] py-3 text-sm font-medium text-ink transition-colors duration-500 [transition-timing-function:cubic-bezier(.25,.1,.25,1)] hover:border-ink",
          className
        )}
      >
        <span className="block h-5 overflow-hidden">
          <span className="flex flex-col transition-transform duration-500 [transition-timing-function:cubic-bezier(.25,.1,.25,1)] group-hover:-translate-y-1/2">
            <span className="block h-5 leading-5">{children}</span>
            <span aria-hidden="true" className="block h-5 leading-5">
              {children}
            </span>
          </span>
        </span>
      </a>
    );
  }

  const s = FILLED_STYLES[variant];

  return (
    <a
      href={href}
      onClick={onClick}
      data-magnetic
      style={
        {
          "--spread": "90deg",
          "--shimmer-color": s.orbBg,
          "--radius": "9999px",
          "--speed": "3s",
          "--cut": "0.05em",
          "--bg": s.bg,
        } as CSSProperties
      }
      className={cn(
        // No transition-transform / active:translate here: the magnetic pull
        // writes `transform` directly, and a CSS transition on the same
        // property double-eases it into mush.
        "group relative z-0 flex w-auto items-center gap-3 overflow-hidden [border-radius:var(--radius)] [background:var(--bg)]",
        compact ? "py-2 pr-2 pl-5" : "py-[10px] pr-[10px] pl-6",
        className
      )}
    >
      <div className="absolute inset-0 -z-30 overflow-visible blur-[2px] [@container-[size]]">
        <div className="animate-shimmer-slide absolute inset-0 aspect-square h-[100cqh] rounded-none [mask:none]">
          <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [translate:0_0] [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </div>
      </div>

      <span
        className="block overflow-hidden text-sm font-medium"
        style={{ color: s.fg, height: compact ? 18 : 20 }}
      >
        <span
          className="flex flex-col transition-transform duration-500 [transition-timing-function:cubic-bezier(.25,.1,.25,1)] group-hover:-translate-y-1/2"
        >
          <span className="block leading-5" style={{ height: compact ? 18 : 20 }}>
            {children}
          </span>
          <span aria-hidden="true" className="block leading-5" style={{ height: compact ? 18 : 20 }}>
            {children}
          </span>
        </span>
      </span>

      <span
        className={cn(
          "grid flex-none place-items-center rounded-full",
          compact ? "size-6" : "size-7 sm:size-8"
        )}
        style={{ background: s.orbBg, color: s.orbFg }}
      >
        <ArrowUpRight
          className="size-4 rotate-0 transition-transform duration-500 [transition-timing-function:cubic-bezier(.25,.1,.25,1)] group-hover:rotate-45"
          strokeWidth={2}
        />
      </span>

      <div
        className={cn(
          "absolute inset-0 size-full rounded-full",
          "shadow-[inset_0_-8px_10px_#ffffff1f] transition-all duration-300 ease-in-out",
          "group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]"
        )}
      />
      <div className="absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]" />
    </a>
  );
}
