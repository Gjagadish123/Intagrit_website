import { Sparkle } from "lucide-react";

import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { CtaLink } from "@/components/cta-link";
import { HeroIntro } from "@/components/motion/hero-intro";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { SiteHeader } from "@/components/site-header";
import { FOUNDED_YEAR } from "@/lib/contact";

export function Hero() {
  return (
    <header
      id="hero"
      data-screen-label="Top"
      className="relative flex min-h-dvh flex-col overflow-clip bg-[#EFEFEF]"
    >
      <HeroBackdrop />

      <SiteHeader />

      <div className="flex-1" />

      <HeroIntro>
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-[clamp(20px,3.4vw,48px)] pt-8 pb-[clamp(56px,6vw,80px)]">
        <p
          data-hero-eyebrow
          className="mb-[clamp(20px,2.6vw,32px)] text-[clamp(13px,1vw,14px)] font-medium tracking-[0.06em] text-gray-700"
        >
          IntaGrit Technology — Software · Cloud · AI
        </p>
        <h1 className="max-w-[1120px] text-[clamp(1.75rem,7.2vw,4.2rem)] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[clamp(2.5rem,5vw,4.2rem)]">
          We build software that runs
          <br className="hidden sm:inline" />
          <span className="sm:hidden"> </span>
          your business — and{" "}
          <AnimatedGradientText
            colorFrom="#3D5CFF"
            colorTo="#9B4DFF"
            speed={0.5}
            className="pr-[0.05em] font-serif text-[1.05em] italic"
          >
            intelligence
          </AnimatedGradientText>
          <br className="hidden sm:inline" />
          <span className="sm:hidden"> </span>
          that runs your software.
        </h1>
        <p
          data-hero-lede
          className="mt-5 max-w-[576px] text-[clamp(15px,1.1vw,16px)] leading-relaxed text-gray-700"
        >
          From custom platforms and mobile apps to AI automations that eliminate repetitive work —
          IntaGrit is the engineering partner growing companies keep.
        </p>
        <div
          data-hero-cta
          className="mt-[clamp(32px,3.4vw,48px)] flex flex-col flex-wrap items-start gap-4 sm:flex-row sm:items-center sm:gap-5"
        >
          <CtaLink href="#contact" variant="orange">
            Start a project
          </CtaLink>
          <CtaLink href="#ai-automations" variant="ghost">
            Explore AI Automations →
          </CtaLink>
          <div className="inline-flex items-center gap-2 rounded bg-white px-3.5 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
            <Sparkle className="size-5 fill-[#3D5CFF] text-[#3D5CFF]" aria-hidden="true" />
            <span className="text-[clamp(13px,1vw,14px)] font-medium">ISO-grade delivery</span>
            <span className="rounded bg-ink px-1.5 py-0.5 text-[clamp(10px,0.8vw,11px)] font-medium text-white">
              Since {FOUNDED_YEAR}
            </span>
          </div>
        </div>
      </div>
      </HeroIntro>
    </header>
  );
}
