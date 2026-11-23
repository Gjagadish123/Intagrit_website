"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

import { EASE, gsap, useGSAP, SplitText } from "@/lib/gsap";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "div";

/**
 * Line-masked heading reveal: SplitText clips each line, then the lines rise
 * into place on scroll. `autoSplit` re-splits on font load and resize so the
 * line boxes never end up measured against a fallback face.
 *
 * NOTE: callers must not pass `text-wrap: balance` — it fights line splitting.
 */
export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  stagger = 0.09,
  start = "top 86%",
  duration = 1.05,
}: {
  as?: HeadingTag;
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "split-line",
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 115,
              duration,
              delay,
              stagger,
              ease: EASE.reveal,
              scrollTrigger: { trigger: el, start, once: true },
            });
          },
        });
        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [delay, stagger, start, duration] }
  );

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
