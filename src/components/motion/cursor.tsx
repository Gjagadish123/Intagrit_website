"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The site's pointer: a hairline ring that lags behind a solid dot, both in
 * `mix-blend-mode: difference` so they invert against the paper canvas and the
 * dark AI band without needing per-section theming.
 *
 * Contextual states are declarative — any element can opt in:
 *   data-cursor="view"           ring opens up and the dot dissolves
 *   data-cursor-label="Read"     text shown inside an opened ring
 *   data-magnetic                the element itself is pulled toward the cursor
 *
 * Fine pointers only. Touch and reduced-motion visitors keep the native cursor
 * and never pay for any of this.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // The min-width is not cosmetic: the visual cursor is hidden below md,
      // so without it a narrow desktop window would get `cursor: none` with
      // nothing drawn in its place — no pointer at all. matchMedia re-runs the
      // cleanup on resize, so crossing the breakpoint restores the native one.
      mm.add(
        "(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const ring = root.current?.querySelector<HTMLElement>("[data-cursor-ring]");
          const circle = root.current?.querySelector<HTMLElement>("[data-cursor-circle]");
          const dot = root.current?.querySelector<HTMLElement>("[data-cursor-dot]");
          const label = root.current?.querySelector<HTMLElement>("[data-cursor-text]");
          if (!ring || !circle || !dot || !label) return;

          document.documentElement.classList.add("has-custom-cursor");

          const ringX = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3" });
          const ringY = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3" });
          const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
          const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });

          let visible = false;
          const onMove = (e: PointerEvent) => {
            if (!visible) {
              visible = true;
              // Jump to the pointer before fading in, so it never streaks in
              // from the top-left corner on the first move.
              gsap.set([ring, dot], { x: e.clientX, y: e.clientY });
              gsap.to(root.current, { opacity: 1, duration: 0.3 });
            }
            ringX(e.clientX);
            ringY(e.clientY);
            dotX(e.clientX);
            dotY(e.clientY);
          };

          const onLeave = () => {
            visible = false;
            gsap.to(root.current, { opacity: 0, duration: 0.2 });
          };

          // --- contextual states -------------------------------------------
          const INTERACTIVE = 'a, button, [role="button"], input, textarea, [data-cursor]';

          const setState = (target: HTMLElement | null) => {
            const view = target?.closest<HTMLElement>('[data-cursor="view"]');
            const hot = target?.closest<HTMLElement>(INTERACTIVE);

            if (view) {
              label.textContent = view.dataset.cursorLabel ?? "View";
              // Difference-blend text is unreadable over a busy photograph, and
              // the plates are photographs. In the open state the cursor drops
              // out of the blend and becomes a solid ink disc instead.
              gsap.set(root.current, { mixBlendMode: "normal" });
              gsap.to(circle, {
                scale: 2.9,
                backgroundColor: "#0E1116",
                borderColor: "#0E1116",
                duration: 0.45,
                ease: "power3.out",
              });
              gsap.to(dot, { scale: 0, duration: 0.3, ease: "power3.out" });
              gsap.to(label, { opacity: 1, duration: 0.3, delay: 0.05 });
              return;
            }

            gsap.to(label, { opacity: 0, duration: 0.15 });
            gsap.to(circle, {
              scale: hot ? 1.55 : 1,
              backgroundColor: "rgba(255,255,255,0)",
              borderColor: "#ffffff",
              duration: 0.45,
              ease: "power3.out",
              // Only return to difference once the disc has actually faded, or
              // the ink fill flashes inverted on the way out.
              onComplete: () => gsap.set(root.current, { mixBlendMode: "difference" }),
            });
            gsap.to(dot, { scale: hot ? 0.4 : 1, duration: 0.3, ease: "power3.out" });
          };

          const onOver = (e: PointerEvent) => setState(e.target as HTMLElement | null);

          // --- magnetism ----------------------------------------------------
          // Delegated: the per-element move listener only exists while the
          // pointer is actually inside a magnetic element, so idle pointer
          // movement costs nothing.
          let magnet: HTMLElement | null = null;
          let magnetMove: ((e: PointerEvent) => void) | null = null;

          const onMagnetEnter = (e: PointerEvent) => {
            const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-magnetic]");
            if (!el || el === magnet) return;

            magnet = el;
            const pullX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
            const pullY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

            magnetMove = (ev: PointerEvent) => {
              const r = el.getBoundingClientRect();
              // Capped at ~14px so the control never detaches from its layout
              // slot — it leans toward you, it doesn't chase you.
              pullX(gsap.utils.clamp(-14, 14, (ev.clientX - (r.left + r.width / 2)) * 0.32));
              pullY(gsap.utils.clamp(-14, 14, (ev.clientY - (r.top + r.height / 2)) * 0.32));
            };
            el.addEventListener("pointermove", magnetMove);

            el.addEventListener(
              "pointerleave",
              () => {
                if (magnetMove) el.removeEventListener("pointermove", magnetMove);
                magnetMove = null;
                magnet = null;
                gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
              },
              { once: true }
            );
          };

          window.addEventListener("pointermove", onMove, { passive: true });
          window.addEventListener("pointerover", onOver, { passive: true });
          window.addEventListener("pointerover", onMagnetEnter, { passive: true });
          document.addEventListener("pointerleave", onLeave);

          return () => {
            document.documentElement.classList.remove("has-custom-cursor");
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerover", onOver);
            window.removeEventListener("pointerover", onMagnetEnter);
            document.removeEventListener("pointerleave", onLeave);
            if (magnet && magnetMove) magnet.removeEventListener("pointermove", magnetMove);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] opacity-0 mix-blend-difference max-md:hidden"
    >
      {/* The ring carries position; the circle inside it carries scale, so the
          label can sit at a real font size instead of being scaled up blurry. */}
      <span data-cursor-ring className="absolute top-0 left-0 will-change-transform">
        <span
          data-cursor-circle
          className="absolute -top-[19px] -left-[19px] block size-[38px] rounded-full border border-white"
        />
        <span
          data-cursor-text
          className="absolute top-0 left-0 block -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-white uppercase opacity-0"
        >
          View
        </span>
      </span>
      <span
        data-cursor-dot
        className="absolute -top-[3px] -left-[3px] size-[6px] rounded-full bg-white will-change-transform"
      />
    </div>
  );
}
