"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

// Registration touches window, so it must not run during SSR of "use client" files.
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);
}

/** Shared easing + timing so every motion in the site feels like one hand. */
export const EASE = {
  out: "power3.out",
  reveal: "power4.out",
  inOut: "power2.inOut",
} as const;

export { gsap, useGSAP, ScrollTrigger, ScrollSmoother, SplitText };
