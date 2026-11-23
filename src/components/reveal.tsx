"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

import { EASE, gsap, useGSAP } from "@/lib/gsap";

/**
 * Scroll-triggered reveal used across every section. GSAP-driven so the whole
 * site shares one scroll system (and one cleanup path).
 *
 * The hidden start state lives in CSS (`.js-motion [data-reveal]`) rather than
 * in the tween: `gsap.from` renders its start state at tween-creation time,
 * which on a cold load means content paints visible and then blinks out. CSS
 * owns it before first paint instead, so this animates TO visible.
 *
 * Reduced-motion users never match that CSS rule and never run this animation,
 * so content is simply present.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Breakpoint MUST match the [data-reveal] rule in app/globals.css.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.fromTo(
          ref.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay,
            ease: EASE.out,
            scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [delay] }
  );

  return (
    <div ref={ref} data-reveal className={className}>
      {children}
    </div>
  );
}
