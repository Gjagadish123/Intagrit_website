"use client";

import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { gsap, useGSAP, ScrollSmoother, ScrollTrigger } from "@/lib/gsap";

/**
 * ScrollSmoother wrapper. Momentum scrolling is desktop-only by design —
 * touch devices keep native scroll, and reduced-motion users get neither
 * smoothing nor data-speed parallax.
 *
 * Anything `position: fixed` must render OUTSIDE #smooth-wrapper (the content
 * div is transformed, which would otherwise trap fixed children).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(() => {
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
        if (!motionOk || !isDesktop || ScrollTrigger.isTouch === 1) return;

        // Pass ELEMENTS, not selector strings: useGSAP's scope resolves
        // selectors via scope.querySelectorAll(), which cannot match the
        // scope element itself — ScrollSmoother would then inject its own
        // wrapper into React-owned DOM.
        if (!wrapper.current || !content.current) return;

        const smoother = ScrollSmoother.create({
          wrapper: wrapper.current,
          content: content.current,
          smooth: 1.1,
          effects: true, // enables data-speed / data-lag parallax
          normalizeScroll: true,
          ignoreMobileResize: true,
        });

        // Same-page hash links (the /services practice index, home #process)
        // would otherwise jump — route them through the smoother instead.
        const onClick = (e: MouseEvent) => {
          const link = (e.target as HTMLElement | null)?.closest?.('a[href*="#"]');
          if (!(link instanceof HTMLAnchorElement)) return;
          const url = new URL(link.href, window.location.href);
          if (url.pathname !== window.location.pathname || !url.hash) return;
          const target = document.querySelector(url.hash);
          if (!target) return;
          e.preventDefault();
          smoother.scrollTo(target, true, "top 80px");
          history.pushState(null, "", url.hash);
        };
        document.addEventListener("click", onClick);

        // Arriving from another page with a hash: the native jump cannot work
        // here, because the content is translated rather than scrolled.
        // Deferred one beat so ScrollTrigger has measured the page first.
        const arrival = gsap.delayedCall(0.2, () => {
          const target = window.location.hash && document.querySelector(window.location.hash);
          if (target) smoother.scrollTo(target, false, "top 80px");
        });

        return () => {
          arrival.kill();
          document.removeEventListener("click", onClick);
          smoother.kill();
        };
      }
    );

    return () => mm.revert();
  }, { scope: wrapper });

  // Every page opens at the top: links, Back/Forward, and reloads alike. This
  // wrapper outlives navigation, so the scroll position would otherwise carry
  // over to the next page. Runs after the smoother above is created. Links to a
  // section (#projects) are left alone so they still land on that section.
  useLayoutEffect(() => {
    ScrollTrigger.clearScrollMemory("manual");
    if (window.location.hash) return;
    // scrollTo(0, false) rather than scrollTop(0), which would visibly glide up.
    ScrollSmoother.get()?.scrollTo(0, false);
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content" ref={content}>
        {children}
      </div>
    </div>
  );
}
