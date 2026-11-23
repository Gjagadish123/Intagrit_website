"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

import { EASE, gsap, useGSAP, SplitText } from "@/lib/gsap";
import { introReady } from "@/lib/intro";

/**
 * Hero entrance timeline. Runs once on load (no ScrollTrigger — the hero is
 * already in view) and lands on exactly the hero's static composition, so the
 * approved design is unchanged; it just arrives instead of appearing.
 */
export function HeroIntro({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = root.current?.querySelector("h1");
        if (!heading) return;

        // autoSplit + onSplit: next/font uses font-display:swap, so lines
        // measured at hydration can be measured against the fallback face.
        // Re-splitting on font load keeps the line boxes honest, and returning
        // the timeline lets SplitText revert/re-sync it.
        const split = SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "split-line",
          onSplit(self) {
            // Held until the intro curtain hands off (or resolves immediately
            // when the curtain is skipped), so the hero rises out from under
            // the lifting sheet instead of having already played behind it.
            const tl = gsap.timeline({
              defaults: { ease: EASE.reveal },
              delay: 0.15,
              paused: true,
            });
            introReady.then(() => tl.play());

            // fromTo (not from): the start state already exists in CSS via
            // .js-motion, so these must animate TO visible, not from it.
            tl.fromTo(
              "[data-hero-eyebrow]",
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7 },
              0
            );

            if (self.lines.length) {
              tl.from(self.lines, { yPercent: 115, duration: 1.15, stagger: 0.11 }, 0.12);
            }

            tl.fromTo(
              "[data-hero-lede]",
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8 },
              0.55
            ).fromTo(
              "[data-hero-cta] > *",
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
              0.7
            );

            return tl;
          },
        });

        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
