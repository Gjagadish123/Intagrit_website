import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";

import { Cursor } from "@/components/motion/cursor";
import { IntroCurtain } from "@/components/motion/intro-curtain";
import { ScrollRail } from "@/components/motion/scroll-rail";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { EMAIL, FOUNDED_YEAR, OFFICES, PHONES, SOCIALS } from "@/lib/contact";
import { NOINDEX, SITE_URL } from "@/lib/site";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "IntaGrit Technology | SAP, Security, Integration & Software",
    template: "%s | IntaGrit Technology",
  },
  description:
    "IntaGrit Technology is a technology partner for SAP solutions, cybersecurity, integration, IT workforce, custom software, AI, and DevOps, helping organizations achieve scalability, resilience, and operational excellence.",
  keywords: [
    "SAP consulting",
    "SAP BTP",
    "SAP Analytics Cloud",
    "SAP Ariba",
    "cybersecurity services",
    "penetration testing",
    "MuleSoft integration",
    "IT staffing",
    "custom software development",
    "AI automation",
    "DevOps",
    "Hyderabad IT company",
  ],
  applicationName: "IntaGrit Technology",
  authors: [{ name: "IntaGrit Technology", url: SITE_URL }],
  creator: "IntaGrit Technology",
  openGraph: {
    type: "website",
    siteName: "IntaGrit Technology",
    locale: "en_US",
    url: SITE_URL,
    title: "IntaGrit Technology | SAP, Security, Integration & Software",
    description:
      "SAP solutions, cybersecurity, integration, IT workforce, custom software, AI, and DevOps from one accountable partner.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@IntaGrit",
    creator: "@IntaGrit",
    title: "IntaGrit Technology | SAP, Security, Integration & Software",
    description:
      "SAP solutions, cybersecurity, integration, IT workforce, custom software, AI, and DevOps from one accountable partner.",
  },
  robots: NOINDEX
    ? { index: false, follow: false, nocache: true }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
};

export const viewport: Viewport = {
  themeColor: "#F6F6F4",
};

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "IntaGrit Technology",
  url: SITE_URL,
  email: EMAIL,
  telephone: PHONES.map((p) => p.e164),
  foundingDate: String(FOUNDED_YEAR),
  slogan: "Effective. Connected. Productive.",
  address: OFFICES.map((o) => ({ "@type": "PostalAddress", ...o.postal })),
  sameAs: SOCIALS.map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // No `scroll-smooth` class: CSS smooth scrolling fights ScrollSmoother.
    // suppressHydrationWarning here is ONLY for browser extensions that stamp
    // their own attributes on <html>/<body> before React hydrates (Rtrvr.ai's
    // `rtrvr-*`, Grammarly, Dark Reader, and friends). It suppresses one level
    // only — this element's own attributes — so it cannot hide a mismatch in
    // any component. Nothing dynamic of ours renders on these two tags: the
    // classNames are static font variables. Do NOT spread this onto real
    // components; a mismatch there is a bug and must stay loud.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body suppressHydrationWarning className="bg-paper text-ink font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORG_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>

        {/* Everything below is position:fixed, so it must live OUTSIDE
            #smooth-wrapper — the content div is transformed, which would
            otherwise trap fixed children inside it. That includes the sticky
            nav: the inline header inside each hero cannot be fixed, so this
            second, retracted copy slides in once you scroll past it. */}
        <SiteHeader sticky />
        <WhatsAppFab />
        <IntroCurtain />
        <ScrollRail />
        <Cursor />
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none fixed inset-0 z-[80] opacity-[0.055] mix-blend-overlay"
        />
      </body>
    </html>
  );
}
