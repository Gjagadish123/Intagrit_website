import { cn } from "@/lib/utils";

/**
 * Code-native geometric marks — one per practice, drawn rather than stock:
 * stacked planes for the BTP platform, a rising chart for analytics, a shield
 * for cyber security, a node mesh for integration, a spark for AI automations, an endless loop for DevOps,
 * a closed exchange loop for Ariba, and paired rings for the workforce practice.
 */
export function PillarMotif({ slug, className }: { slug: string; className?: string }) {
  const common = {
    viewBox: "0 0 100 100",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    "aria-hidden": true as const,
    className: cn("size-full", className),
  };

  if (slug === "sap-btp") {
    return (
      <svg {...common}>
        <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:-translate-y-[3px]">
          <path d="M50 12 88 32 50 52 12 32Z" />
          <path d="M12 50 50 70 88 50" opacity="0.55" />
          <path d="M12 68 50 88 88 68" opacity="0.3" />
        </g>
      </svg>
    );
  }

  if (slug === "sap-analytics-cloud") {
    return (
      <svg {...common} strokeLinecap="round" strokeLinejoin="round">
        <g className="origin-bottom transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-y-105">
          <path d="M22 84V62M42 84V48M62 84V56M82 84V30" opacity="0.45" strokeWidth={6} />
          <path d="M14 50 40 28 60 38 88 12" />
          <path d="M72 12h16v16" />
        </g>
      </svg>
    );
  }

  if (slug === "ai-automations") {
    return (
      <svg {...common} strokeLinecap="round" strokeLinejoin="round">
        <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:rotate-12">
          <path d="M50 20c3 16 14 27 30 30-16 3-27 14-30 30-3-16-14-27-30-30 16-3 27-14 30-30Z" />
          <circle cx="80" cy="22" r="5" opacity="0.5" />
          <circle cx="22" cy="80" r="4" opacity="0.35" />
        </g>
      </svg>
    );
  }

  if (slug === "devops") {
    return (
      <svg {...common} strokeLinecap="round" strokeLinejoin="round">
        <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-105">
          <path d="M50 50C40 36 32 30 24 30a20 20 0 0 0 0 40c8 0 16-6 26-20s18-20 26-20a20 20 0 0 1 0 40c-8 0-16-6-26-20Z" />
          <path d="m68 24 8 6-8 6M32 64l-8 6 8 6" opacity="0.5" />
        </g>
      </svg>
    );
  }

  if (slug === "cyber-security") {
    return (
      <svg {...common}>
        <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-105">
          <path d="M50 10 84 24v28c0 20-14 32-34 38-20-6-34-18-34-38V24Z" />
          <path d="M50 26v48" opacity="0.35" />
          <path d="M36 44h28" opacity="0.35" />
        </g>
      </svg>
    );
  }

  if (slug === "software-development") {
    return (
      <svg {...common} strokeLinecap="round" strokeLinejoin="round">
        <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-105">
          <path d="M34 32 14 50l20 18" />
          <path d="M66 32 86 50 66 68" />
          <path d="M56 24 44 76" opacity="0.4" />
        </g>
      </svg>
    );
  }

  if (slug === "sap-ariba") {
    return (
      <svg {...common} strokeLinecap="round">
        <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:rotate-45">
          <path d="M26 38a28 28 0 0 1 48 0" />
          <path d="M74 62a28 28 0 0 1-48 0" />
          <path d="M74 38V22M74 38H58" />
          <path d="M26 62v16M26 62h16" />
        </g>
      </svg>
    );
  }

  if (slug === "integration") {
    const nodes = [
      [20, 24],
      [50, 40],
      [80, 24],
      [20, 76],
      [50, 60],
      [80, 76],
    ];
    return (
      <svg {...common}>
        <path d="M20 24 50 40 80 24M20 76 50 60 80 76M50 40 50 60" opacity="0.5" />
        {nodes.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={5}
            className="transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:scale-125"
            style={{ transformOrigin: `${cx}px ${cy}px`, transitionDelay: `${i * 50}ms` }}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle
        cx="42"
        cy="50"
        r="30"
        className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:translate-x-[6px]"
      />
      <circle
        cx="58"
        cy="50"
        r="30"
        opacity="0.5"
        className="origin-center transition-transform duration-700 ease-[cubic-bezier(.25,.1,.25,1)] group-hover:-translate-x-[6px]"
      />
    </svg>
  );
}
