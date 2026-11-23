import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { PRIVACY_POLICY } from "@/lib/legal";
import { og } from "@/lib/seo";

export const metadata: Metadata = {
  title: PRIVACY_POLICY.title,
  description: PRIVACY_POLICY.description,
  alternates: { canonical: `/${PRIVACY_POLICY.slug}` },
  openGraph: og(
    `${PRIVACY_POLICY.title} — IntaGrit Technology`,
    PRIVACY_POLICY.description,
    `/${PRIVACY_POLICY.slug}`
  ),
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={PRIVACY_POLICY} />;
}
