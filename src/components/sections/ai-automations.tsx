import { Bot, Zap, FileSearch, Brain } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

const CARDS = [
  {
    icon: Bot,
    title: "AI Agents & Chat Bots",
    body: "Domain-trained assistants for support, sales, and operations that resolve tickets, qualify leads, and escalate with full context.",
  },
  {
    icon: Zap,
    title: "Workflow & Back-Office Automation",
    body: "Invoice processing, onboarding, approvals, reconciliation — orchestrated end-to-end with humans in the loop where it matters.",
  },
  {
    icon: FileSearch,
    title: "Document Intelligence",
    body: "Extract, classify, and validate data from contracts, KYC docs, and forms with near-human accuracy at machine speed.",
  },
  {
    icon: Brain,
    title: "LLM Platforms & RAG",
    body: "RAG pipelines, fine-tuning, and evals on your private data — deployed on your cloud, governed by your policies.",
  },
];

/* Deterministic bar heights (0–1) — fixed so SSR and client render identically. */
const STREAM_BARS = [
  0.42, 0.78, 0.31, 0.92, 0.55, 0.68, 0.25, 0.84, 0.47, 0.71, 0.36, 0.95, 0.58, 0.29, 0.81,
  0.44, 0.66, 0.88, 0.33, 0.74, 0.51, 0.27, 0.9, 0.62, 0.39, 0.85, 0.48, 0.7, 0.3, 0.93,
  0.56, 0.24, 0.79, 0.45, 0.67, 0.35, 0.87, 0.52, 0.76, 0.41,
];

function DataStream() {
  return (
    <div
      aria-hidden="true"
      className="edge-mask mt-[clamp(40px,4.5vw,64px)] flex h-[72px] items-end gap-[clamp(6px,0.9vw,14px)] overflow-hidden"
    >
      {STREAM_BARS.map((h, i) => (
        <span
          key={i}
          className="animate-stream w-[3px] flex-none rounded-full"
          style={{
            height: `${Math.round(10 + h * 62)}px`,
            background: "linear-gradient(180deg, #3D5CFF, #9B4DFF)",
            animationDelay: `${(i % 9) * 0.29}s`,
          }}
        />
      ))}
    </div>
  );
}

export function AiAutomations() {
  return (
    <section
      id="ai-automations"
      data-screen-label="AI Automations"
      className="bg-ink relative z-[2] -mt-8 overflow-hidden rounded-t-[clamp(32px,4vw,48px)] py-[clamp(80px,8vw,128px)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 25% 0%, rgba(61,92,255,0.16), transparent 55%), radial-gradient(ellipse at 80% 110%, rgba(155,77,255,0.1), transparent 50%)",
        }}
      />
      <div aria-hidden="true" className="bg-grain absolute inset-0 opacity-[0.04]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <SectionIntro
          dark
          index="03"
          label="Intelligence"
          badge="AI Automations — our flagship"
          title={
            <>
              Stop doing work
              <br className="hidden sm:inline" />
              <span className="sm:hidden"> </span>
              software can do{" "}
              <AnimatedGradientText
                colorFrom="#3D5CFF"
                colorTo="#9B4DFF"
                speed={0.5}
                className="pr-[0.05em] font-serif text-[1.05em] italic"
              >
                for you
              </AnimatedGradientText>
              .
            </>
          }
          lede="We design and deploy AI agents and automation pipelines that read documents, answer customers, reconcile data, and run entire workflows — supervised, auditable, and integrated with the systems you already use."
        />

        <Reveal delay={0.15}>
          <DataStream />
        </Reveal>

        <div className="mt-[clamp(40px,4vw,56px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={0.15 + i * 0.05}>
              <div className="relative h-full rounded-xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 -top-px h-px"
                  style={{
                    background: "linear-gradient(90deg, transparent, #3D5CFF, #9B4DFF, transparent)",
                  }}
                />
                <span className="bg-brand-blue/10 grid size-11 place-items-center rounded-xl">
                  <Icon className="text-brand-blue size-[22px]" strokeWidth={2} />
                </span>
                <h3 className="mt-[18px] text-base font-semibold tracking-[-0.01em]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-[clamp(40px,4vw,48px)] flex">
            <CtaLink href="/contact" variant="white">
              See AI in action — book a live demo
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
