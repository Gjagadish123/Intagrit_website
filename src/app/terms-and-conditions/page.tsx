import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { TERMS_AND_CONDITIONS } from "@/lib/legal";
import { og } from "@/lib/seo";

export const metadata: Metadata = {
  title: TERMS_AND_CONDITIONS.title,
  description: TERMS_AND_CONDITIONS.description,
  alternates: { canonical: `/${TERMS_AND_CONDITIONS.slug}` },
  openGraph: og(
    `${TERMS_AND_CONDITIONS.title} — IntaGrit Technology`,
    TERMS_AND_CONDITIONS.description,
    `/${TERMS_AND_CONDITIONS.slug}`
  ),
};

export default function TermsAndConditionsPage() {
  return <LegalPage doc={TERMS_AND_CONDITIONS} />;
}
