import Image from "next/image";

import { Marquee } from "@/components/ui/marquee";

/**
 * Sources were screenshot crops with white plates and baked drop shadows. They were
 * alpha-keyed by border flood-fill and trimmed to the ink before landing in
 * public/clients; the untouched originals stay in cleints_logos/.
 * Replace with real transparent PNG/SVG marks when the client supplies them.
 */
const CLIENTS = [
  { src: "/clients/toyota-industries.webp", alt: "Toyota Industries Group", w: 196, h: 61 },
  { src: "/clients/fujitsu.webp", alt: "Fujitsu", w: 206, h: 114 },
  { src: "/clients/ntt-data.webp", alt: "NTT Data", w: 198, h: 46 },
  { src: "/clients/adp.webp", alt: "ADP", w: 90, h: 41 },
  { src: "/clients/lam-research.webp", alt: "Lam Research", w: 145, h: 78 },
  { src: "/clients/doosan.webp", alt: "Doosan", w: 136, h: 54 },
  { src: "/clients/zuellig-pharma.webp", alt: "Zuellig Pharma", w: 217, h: 105 },
  { src: "/clients/saudi-investment-bank.webp", alt: "The Saudi Investment Bank", w: 214, h: 73 },
  { src: "/clients/artech.webp", alt: "Artech", w: 135, h: 40 },
  { src: "/clients/kaar.webp", alt: "Kaar Technologies", w: 146, h: 165 },
  { src: "/clients/icon-consulting-group.webp", alt: "Icon Consulting Group", w: 205, h: 53 },
  { src: "/clients/power-international.webp", alt: "Power International", w: 198, h: 101 },
  { src: "/clients/capelli-sport.webp", alt: "Capelli Sport", w: 100, h: 55 },
  { src: "/clients/idea-clinics.webp", alt: "Idea Clinics", w: 136, h: 88 },
  { src: "/clients/microdrive.webp", alt: "microDrive", w: 205, h: 60 },
  { src: "/clients/molecules.webp", alt: "Molecules", w: 148, h: 185 },
  { src: "/clients/yogik.webp", alt: "Yogik Technologies", w: 167, h: 81 },
  { src: "/clients/ss-gold-tmt.webp", alt: "SS Gold TMT", w: 197, h: 74 },
  { src: "/clients/tcc.webp", alt: "TCC", w: 101, h: 100 },
];

export function MarqueeSection() {
  return (
    <section
      id="client-logos"
      className="border-y border-gray-200 bg-white py-[clamp(40px,4.6vw,60px)]"
    >
      <p className="mb-[clamp(20px,2.4vw,30px)] px-5 text-center font-mono text-[11px] tracking-[0.15em] text-gray-600 uppercase">
        Trusted by teams at
      </p>
      <div className="relative overflow-hidden">
        <Marquee pauseOnHover className="p-0 [--duration:60s] [--gap:clamp(36px,4.6vw,72px)]">
          {CLIENTS.map((c) => (
            <span
              key={c.src}
              className="flex h-[clamp(46px,4.8vw,64px)] w-[clamp(118px,12vw,168px)] shrink-0 items-center justify-center"
            >
              <Image
                src={c.src}
                alt={c.alt}
                width={c.w}
                height={c.h}
                /* ponytail: eager — the smooth-scroll wrapper transforms the page, so native
                   lazy-load never fires here. 19 logos, ~290KB total, right under the hero. */
                loading="eager"
                /* h/w-full, not w-auto: an unloaded image with width:auto collapses to 0x0
                   inside a flex slot. multiply hides the faint shadow the keying left behind,
                   which is why this band is white rather than paper. */
                className="h-full w-full object-contain opacity-80 mix-blend-multiply transition duration-300 hover:opacity-100"
              />
            </span>
          ))}
        </Marquee>
        {/* ponytail: plain gradient masks, no CSS mask-image — same effect, no fallback branch */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[clamp(40px,8vw,120px)] bg-linear-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[clamp(40px,8vw,120px)] bg-linear-to-l from-white to-transparent" />
      </div>
    </section>
  );
}
