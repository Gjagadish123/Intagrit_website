/**
 * Legal copy, transcribed from intagrit.com so the wording stays the wording
 * the company already published. Edit the text here, not in the page files.
 */

export type LegalSection = {
  heading: string;
  /** Paragraphs, in order. */
  body?: string[];
  /** Rendered as a bulleted list under the paragraphs. */
  list?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  /** Shown in the page hero and the <title>. */
  shortTitle: string;
  description: string;
  updated: string;
  intro?: string;
  sections: LegalSection[];
};

export const PRIVACY_POLICY: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  shortTitle: "Privacy Policy",
  description:
    "How IntaGrit Technology collects, uses, shares, and protects your information — including cookies and location data in the Inkrita app.",
  updated: "27 June 2025",
  sections: [
    {
      heading: "Information we collect",
      body: [
        "We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support.",
      ],
    },
    {
      heading: "How we use your information",
      body: ["We use the information we collect to:"],
      list: [
        "Provide, maintain, and improve our services",
        "Process transactions and send related information",
        "Send you technical notices and support messages",
        "Respond to your comments and questions",
      ],
    },
    {
      heading: "Information sharing",
      body: [
        "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.",
      ],
    },
    {
      heading: "Data security",
      body: [
        "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
      ],
    },
    {
      heading: "Cookies",
      body: [
        "We use cookies to enhance your experience on our website. You can choose to disable cookies through your browser settings.",
      ],
    },
    {
      heading: "Location data in the Inkrita app",
      body: [
        "Our app Inkrita may collect and use location information to provide certain features and enhance the overall user experience.",
        "Purpose of collection: location data is used to support app functionality such as navigation, personalized content, and nearby service recommendations.",
        "Data usage: this information is processed solely to deliver relevant services within the app and is not shared with third parties.",
        "User control: you can manage location permissions at any time through your device settings. Please note that disabling location access may limit certain functionality of the app.",
        "Data security: we implement appropriate measures to protect your location data and ensure it is handled securely in compliance with applicable privacy regulations.",
        "By using Inkrita, you consent to the collection and use of location data as described in this Privacy Policy.",
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: LegalDoc = {
  slug: "terms-and-conditions",
  title: "Terms and Conditions",
  shortTitle: "Terms & Conditions",
  description:
    "The terms governing use of the IntaGrit Technology website — licence, disclaimer, limitations, and governing law.",
  updated: "27 June 2025",
  sections: [
    {
      heading: "Acceptance of terms",
      body: [
        "By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.",
      ],
    },
    {
      heading: "Use licence",
      body: [
        "Permission is granted to temporarily download one copy of the materials on our website for personal, non-commercial transitory viewing only.",
      ],
    },
    {
      heading: "Disclaimer",
      body: [
        "The materials on our website are provided on an “as is” basis. We make no warranties, expressed or implied, and hereby disclaim all other warranties.",
      ],
    },
    {
      heading: "Limitations",
      body: [
        "In no event shall our company or its suppliers be liable for any damages arising out of the use or inability to use the materials on our website.",
      ],
    },
    {
      heading: "Accuracy of materials",
      body: [
        "The materials appearing on our website could include technical, typographical, or photographic errors. We do not warrant that any of the materials are accurate, complete, or current.",
      ],
    },
    {
      heading: "Modifications",
      body: [
        "We may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms and conditions are governed by and construed in accordance with the laws of Hyderabad, India.",
      ],
    },
  ],
};

export const LEGAL_DOCS: LegalDoc[] = [PRIVACY_POLICY, TERMS_AND_CONDITIONS];
