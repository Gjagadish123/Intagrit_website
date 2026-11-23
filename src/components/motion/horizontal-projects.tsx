"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import { ProjectPlate } from "@/components/project-plate";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * Pinned horizontal gallery: the panel locks to the viewport and the track
 * travels sideways as you scroll down, with a live counter and progress rule.
 * Desktop only — below md the cards fall back to a vertical stack so native
 * touch scrolling is never hijacked.
 */
export function HorizontalProjects({ projects }: { projects: Project[] }) {
  const panel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  // The horizontal layout is only safe once the pin actually exists. Without
  // this, reduced-motion desktop users get a clipped row with nothing to move
  // it — the last two projects would be permanently unreachable.
  const [pinned, setPinned] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motionOk: "(prefers-reduced-motion: no-preference)",
          isDesktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { motionOk, isDesktop } = ctx.conditions as {
            motionOk: boolean;
            isDesktop: boolean;
          };
          if (!motionOk || !isDesktop) return;

          const el = track.current;
          const wrap = panel.current;
          if (!el || !wrap) return;

          const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 120);

          const tween = gsap.to(el, {
            x: () => -distance(),
            ease: "none", // required so scroll and x stay 1:1
            scrollTrigger: {
              trigger: wrap,
              start: "top top",
              end: () => "+=" + distance(),
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (bar.current) gsap.set(bar.current, { scaleX: self.progress });
                setActive((prev) => {
                  const next = Math.min(
                    projects.length - 1,
                    Math.round(self.progress * (projects.length - 1))
                  );
                  return next === prev ? prev : next; // avoid a render per frame
                });
              },
            },
          });

          setPinned(true);

          // Tabbing to an off-screen card would scroll the clipped panel and
          // desync the pin. Translate focus into page scroll instead.
          const onFocusIn = (e: FocusEvent) => {
            const card = (e.target as HTMLElement | null)?.closest?.("[data-card]");
            if (!card || !(card instanceof HTMLElement)) return;
            el.scrollLeft = 0;
            const st = tween.scrollTrigger;
            if (!st) return;
            const index = Number(card.dataset.card ?? 0);
            const ratio = projects.length > 1 ? index / (projects.length - 1) : 0;
            window.scrollTo({ top: st.start + (st.end - st.start) * ratio });
          };
          wrap.addEventListener("focusin", onFocusIn);

          return () => {
            wrap.removeEventListener("focusin", onFocusIn);
            setPinned(false);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: panel, dependencies: [projects.length] }
  );

  return (
    <div
      ref={panel}
      className={cn(
        // overflow-x-clip (not hidden): clip is not a scroll container, so
        // focus can never scroll the panel out from under the pin.
        pinned && "md:flex md:h-screen md:flex-col md:justify-center md:overflow-x-clip"
      )}
    >
      {/* Progress header — only meaningful once the panel is pinned */}
      <div
        className={cn(
          "mx-auto w-full max-w-[1440px] items-center gap-6 px-[clamp(20px,3.4vw,48px)] pb-8",
          pinned ? "hidden md:flex" : "hidden"
        )}
      >
        <span className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
          {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="relative h-px flex-1 bg-gray-300">
          <span
            ref={bar}
            aria-hidden="true"
            className="bg-orange absolute inset-0 origin-left scale-x-0"
          />
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
          Scroll
        </span>
      </div>

      <div
        ref={track}
        className={cn(
          "flex flex-col gap-[clamp(36px,4vw,56px)]",
          pinned
            ? "md:flex-row md:gap-[clamp(24px,2.4vw,40px)] md:will-change-transform"
            : "md:grid md:grid-cols-2 md:gap-[clamp(24px,2.4vw,40px)]"
        )}
      >
        {projects.map((project, i) => (
          <article
            key={project.slug}
            data-card={i}
            className={cn(
              "group/card w-full",
              pinned && "flex-none md:w-[clamp(360px,32vw,520px)]"
            )}
          >
            <Link href={`/blog/${project.slug}`} className="block">
              <ProjectPlate project={project} index={i} priority={i < 2} />

              <h3 className="mt-[18px] text-[clamp(17px,1.4vw,20px)] font-semibold tracking-[-0.015em]">
                {project.name}
              </h3>
              <p className="mt-2 max-w-[520px] text-[clamp(13px,1vw,14px)] leading-relaxed text-gray-600">
                {project.summary}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
