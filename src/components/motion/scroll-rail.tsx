"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { useGSAP, ScrollTrigger, ScrollSmoother } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Mark = { id: string; label: string };

/**
 * Right-edge section index — the page's table of contents as a row of hairline
 * ticks, reading its entries from the `data-screen-label` attributes the
 * sections already carry. The active tick extends and takes the orange
 * functional-marker colour; its label fades in beside it.
 *
 * Desktop only, and it is real navigation, not decoration: every tick is a
 * button that scrolls to its section.
 */
export function ScrollRail() {
  const root = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [active, setActive] = useState(0);
  const pathname = usePathname();

  useGSAP(
    () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-screen-label]")
      ).filter((el) => el.id && el.dataset.screenLabel !== "Footer");

      setMarks(sections.map((el) => ({ id: el.id, label: el.dataset.screenLabel ?? "" })));
      setActive(0);

      const triggers = sections.map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        })
      );

      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true }
  );

  if (marks.length < 3) return null;

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(el, true, "top 80px");
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      ref={root}
      className="fixed top-1/2 right-[clamp(12px,1.6vw,24px)] z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {marks.map((mark, i) => (
        <button
          key={mark.id}
          type="button"
          onClick={() => go(mark.id)}
          aria-label={`Go to ${mark.label}`}
          aria-current={i === active ? "true" : undefined}
          className="group flex cursor-pointer items-center justify-end gap-2.5 py-0.5"
        >
          <span
            aria-hidden="true"
            className={cn(
              "font-mono text-[10px] tracking-[0.14em] uppercase transition-all duration-500 ease-[cubic-bezier(.25,.1,.25,1)]",
              i === active
                ? "text-ink translate-x-0 opacity-100"
                : "translate-x-1 text-gray-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            )}
          >
            {mark.label}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "block h-px transition-all duration-500 ease-[cubic-bezier(.25,.1,.25,1)]",
              i === active
                ? "bg-orange w-[34px]"
                : "w-[14px] bg-gray-400 group-hover:w-[24px] group-hover:bg-gray-600"
            )}
          />
        </button>
      ))}
    </div>
  );
}
