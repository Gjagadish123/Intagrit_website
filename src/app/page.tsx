import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { MarqueeSection } from "@/components/sections/marquee-section";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { AiAutomations } from "@/components/sections/ai-automations";
import { Process } from "@/components/sections/process";
import { Work } from "@/components/sections/work";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand, Footer } from "@/components/sections/cta-footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <MarqueeSection />
        <About />
        <Services />
        <AiAutomations />
        <Process />
        <Work />
        <Testimonials />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
