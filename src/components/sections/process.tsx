"use client";

import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { cn } from "@/lib/utils";

const steps = [
  { num: "01", title: "Discover", desc: "We dive deep into your goals and challenges." },
  { num: "02", title: "Design", desc: "We create tailored strategies to meet your objectives." },
  { num: "03", title: "Implement", desc: "We execute solutions seamlessly and effectively." },
  { num: "04", title: "Monitor", desc: "We ensure performance and adaptability through continuous evaluation." },
  { num: "05", title: "Support", desc: "We offer ongoing assistance to secure long-term success." },
];

export function Process() {
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState<boolean[]>(() => steps.map(() => false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = stepRefs.current.indexOf(entry.target as HTMLDivElement);
          if (index === -1) return;
          setActive((prev) => (prev[index] ? prev : prev.map((v, i) => (i === index ? true : v))));
        });
      },
      { threshold: 0.5 },
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      data-screen-label="Process"
      className="grid min-h-[72svh] content-center bg-white py-[clamp(64px,7.5vw,112px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <SectionIntro
          index="04"
          label="Method"
          badge="How we work"
          title="Our working process."
          lede="From understanding your goals to supporting you long after go-live, every engagement follows the same proven path."
        />

        <div className="mt-[clamp(40px,5.5vw,80px)] grid grid-cols-1 gap-x-[clamp(24px,2.5vw,40px)] gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <Reveal key={step.num} delay={index * 0.1}>
              <div
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className="relative border-t border-gray-200 pt-7"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-orange absolute top-[-1px] left-0 h-[2px] w-9 origin-left transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)]",
                    active[index] ? "scale-x-100" : "scale-x-0"
                  )}
                />
                <p
                  className={cn(
                    "font-mono text-[clamp(1.9rem,3vw,2.9rem)] font-medium tracking-[-0.04em] transition-colors duration-500",
                    active[index] ? "text-ink" : "text-[#8C8C87]"
                  )}
                >
                  {step.num}
                </p>
                <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
