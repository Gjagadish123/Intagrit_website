"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    quote:
      "“IntaGrit didn't just build our platform — they questioned our assumptions and made the product better.”",
    name: "Operations Director",
    role: ", logistics client",
  },
  {
    quote: "“The AI automation paid for itself in the first quarter. We stopped hiring for data entry.”",
    name: "CFO",
    role: ", fintech client",
  },
  {
    quote: "“Weekly demos, honest estimates, senior people. It's how every vendor should work.”",
    name: "CTO",
    role: ", healthcare client",
  },
];

const AUTO_ADVANCE_MS = 6000;

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [index]);

  const active = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      data-screen-label="Testimonials"
      className="grid min-h-[74svh] content-center bg-white py-[clamp(72px,9vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <SectionIntro index="05" label="Client Signals" badge="What clients say" title={null} />

        <div
          aria-hidden="true"
          className="mt-[clamp(16px,2vw,28px)] font-serif text-[clamp(64px,9vw,120px)] leading-[0.62] text-[#E9E9E5] italic select-none"
        >
          &ldquo;
        </div>

        <Reveal>
          <div className="mt-5 grid">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="m-0 [grid-area:1/1]"
              >
                <blockquote className="max-w-[840px] text-[clamp(1.45rem,2.9vw,2.35rem)] leading-[1.35] font-medium tracking-[-0.015em]">
                  {active.quote}
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold">{active.name}</span>
                  <span className="text-gray-500">{active.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-[clamp(32px,3.5vw,48px)] flex items-center gap-5">
          <span className="font-mono text-[11px] tracking-[0.14em] text-gray-600">
            {String(index + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={cn(
                  "h-[3px] rounded-full border-0 p-0 transition-[background-color,width] duration-300",
                  i === index ? "w-10 bg-ink" : "w-5 bg-gray-300 hover:bg-gray-400"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
