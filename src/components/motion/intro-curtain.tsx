"use client";

import { useRef } from "react";
import { withBase } from "@/lib/site";

import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { finishIntro, INTRO_SEEN } from "@/lib/intro";

const PANELS = 5;

/**
 * First-impression curtain.
 *
 * An ink canvas — deliberately NOT the paper the page sits on, so the lift is a
 * real light-out-of-dark reveal rather than a white sheet sliding off white.
 * The brand mark draws itself in while the five practices cycle beneath it and
 * a counter runs 000 → 100 against an orange rule. The curtain then lifts in
 * five staggered columns.
 *
 * The mark carries the identity here rather than a display headline: this is a
 * consultancy, and naming the practices says more in the same two seconds than
 * an adjective would.
 *
 * Rendered in the initial HTML so there is no flash of unstyled hero, and
 * removed in a layout effect (before paint) for repeat visits, reduced-motion
 * users, and anyone who has already seen it this session.
 */
const PRACTICES = [
  "SAP BTP",
  "SAP Ariba",
  "SAP Integration",
  "Cyber Security",
  "IT Workforce",
];

export function IntroCurtain() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const skip =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem(INTRO_SEEN) === "1";

      // Runs pre-paint (useGSAP uses useLayoutEffect), so the skip path never
      // shows a frame of the curtain.
      if (skip) {
        el.style.display = "none";
        finishIntro();
        return;
      }

      sessionStorage.setItem(INTRO_SEEN, "1");

      const html = document.documentElement;
      const prevOverflow = html.style.overflow;
      html.style.overflow = "hidden";
      window.scrollTo(0, 0);

      const counter = { v: 0 };
      const items = gsap.utils.toArray<HTMLElement>("[data-intro-practice]");
      const RUN = 1.45; // counter + rule duration
      const OUT = 1.62; // when the curtain starts leaving — after the last label lands

      const tl = gsap.timeline({
        onComplete: () => {
          html.style.overflow = prevOverflow;
          el.style.display = "none";
          // Pinned/scrubbed triggers were measured under a locked scrollbar.
          ScrollTrigger.refresh();
        },
      });

      // Mark first — it is the thing being introduced.
      tl.fromTo(
        "[data-intro-mark]",
        { scale: 0.82, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" },
        0
      )
        .fromTo(
          "[data-intro-name]",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          0.18
        )
        .to(
          counter,
          {
            v: 100,
            duration: RUN,
            ease: "power2.inOut",
            snap: { v: 1 },
            onUpdate: () => {
              if (count.current) {
                count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
              }
            },
          },
          0
        )
        .to("[data-intro-rule]", { scaleX: 1, duration: RUN, ease: "power2.inOut" }, 0);

      // Practice roll. Outgoing and incoming MUST share start, duration and
      // ease — otherwise they drift out of lockstep and both sit in the mask at
      // once, reading as a rendering fault rather than a roll. Each box fills
      // the mask exactly, so ±100% is precisely one line.
      // Paced so the fifth label settles (0.32 + 4*0.22 + 0.34 = 1.54) with a
      // beat to spare before OUT — otherwise it is still arriving as the
      // curtain lifts and never actually reads.
      const STEP = 0.22;
      const ROLL = { duration: 0.34, ease: "power3.inOut" };
      items.forEach((item, i) => {
        const at = 0.32 + i * STEP;
        tl.fromTo(item, { yPercent: 100 }, { yPercent: 0, ...ROLL }, at);
        if (i > 0) tl.to(items[i - 1], { yPercent: -100, ...ROLL }, at);
      });

      tl.to("[data-intro-meta]", { opacity: 0, duration: 0.28, ease: "none" }, OUT - 0.12)
        // The hero starts rising while the sheet is still travelling — the two
        // motions overlap instead of queueing, which is what makes it read as
        // one gesture rather than a loading screen followed by a page.
        .add(finishIntro, OUT)
        .to(
          "[data-intro-center]",
          { yPercent: -60, opacity: 0, duration: 0.7, ease: "power3.inOut" },
          OUT
        )
        .to(
          "[data-intro-panel]",
          {
            yPercent: -100,
            duration: 0.9,
            ease: "power3.inOut",
            stagger: { each: 0.06, from: "start" },
          },
          OUT
        );

      return () => {
        html.style.overflow = prevOverflow;
      };
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
      data-intro-curtain
    >
      {/* The columns that lift away. Ink, not paper — the reveal needs contrast. */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }, (_, i) => (
          <span key={i} data-intro-panel className="bg-ink h-full flex-1 will-change-transform" />
        ))}
      </div>

      {/* A single cool wash behind the mark, in the logo's own blue. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 42%, rgba(27,122,182,0.20), transparent 70%)",
        }}
      />

      <div className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,3.4vw,48px)] py-[clamp(20px,3vw,40px)]">
        <div
          data-intro-meta
          className="flex items-start justify-between font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase"
        >
          <span>IntaGrit&reg; Technology</span>
        </div>

        <div
          data-intro-center
          className="flex flex-1 flex-col items-center justify-center gap-[clamp(20px,2.6vw,34px)]"
        >
          {/* The generated animation ships on its own dark grey; a radial mask
              feathers its edges so it sits on the ink ground instead of reading
              as a lighter square. 44KB — less than the still it replaces. */}
          <video
            data-intro-mark
            autoPlay
            muted
            playsInline
            preload="auto"
            poster={withBase("/logo-poster.webp")}
            className="size-[clamp(120px,17vw,200px)] object-contain will-change-transform"
            style={{
              maskImage: "radial-gradient(circle at 50% 50%, #000 62%, transparent 78%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 62%, transparent 78%)",
            }}
          >
            <source src={withBase("/video/logo-anim.webm")} type="video/webm" />
            <source src={withBase("/video/logo-anim.mp4")} type="video/mp4" />
          </video>

          <div data-intro-name className="flex flex-col items-center gap-[clamp(10px,1.4vw,18px)]">
            <p className="text-center text-[clamp(1.6rem,4.6vw,3.2rem)] leading-none font-medium tracking-[-0.03em] text-white">
              IntaGrit <span className="text-white/45">Technology</span>
            </p>

            {/* Practice roll — says what the company does while it loads. */}
            <span className="relative block h-[1.6em] overflow-hidden font-mono text-[clamp(11px,1.1vw,13px)] tracking-[0.18em] uppercase">
              {PRACTICES.map((practice) => (
                <span
                  key={practice}
                  data-intro-practice
                  // inset-0 (not bottom-0): each box is exactly the mask height,
                  // so a ±100% shift is exactly one line and the roll can never
                  // show two labels at once.
                  className="absolute inset-0 flex items-center justify-center whitespace-nowrap text-[#5AA9DC] will-change-transform"
                >
                  {practice}
                </span>
              ))}
            </span>
          </div>
        </div>

        <div data-intro-meta>
          <span
            data-intro-rule
            className="bg-orange mb-[clamp(14px,1.8vw,24px)] block h-px w-full origin-left scale-x-0"
          />
          <div className="flex items-end justify-between gap-6">
            <span className="font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">
              Your premier partner for global IT
            </span>
            <span
              ref={count}
              className="font-mono text-[clamp(2.2rem,7vw,5.4rem)] leading-[0.8] font-medium tracking-[-0.04em] text-white tabular-nums"
            >
              000
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
