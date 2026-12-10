/**
 * Company facts and boilerplate, in one place. Consumed by the footer, the contact
 * page, the homepage About section, and the Organization JSON-LD in app/layout.tsx —
 * keep them here so an address, number, or the blurb never drifts between them.
 */

export const EMAIL = "info@intagrit.com";

/**
 * Google Apps Script web app that receives the /contact form: it saves each
 * enquiry to a Google Sheet and emails it to intagrit.info@gmail.com. Setup steps
 * and the script itself: google-apps-script/contact-form.gs.
 *
 * Paste the deployment's URL (it ends in /exec) here. While this is empty the
 * contact form falls back to public/api/contact.php, which only works on
 * Hostinger. The careers form always uses contact.php (it uploads a resume).
 */
export const CONTACT_FORM_URL = "";

/**
 * Single source of truth for the company's age.
 *
 * These numbers used to be typed in six places and had drifted into three
 * mutually exclusive answers on the About page alone — "Since 2022" in the hero,
 * "5 yrs / Founded 2022" in the stats, and "started in 2019 … Seven years later"
 * in the body, with schema.org claiming 2019. Everything now derives from here,
 * so they cannot disagree again.
 *
 * NOTE: 2022 is what the stats block most recently said — CONFIRM THE REAL YEAR.
 * intagrit.com currently advertises "10+ years experience", which matches
 * neither 2019 nor 2022.
 */
export const FOUNDED_YEAR = 2022;

/** Recomputed at build time, so it never goes stale on its own. */
export const YEARS_IN_BUSINESS = new Date().getFullYear() - FOUNDED_YEAR;

/** Company boilerplate, verbatim from intagrit.com. */
export const COMPANY_BLURB =
  "At IntaGrit Technology Private Limited, we are passionate about driving innovation and delivering tailored solutions that empower businesses to excel in the digital age. As a trusted technology partner, we specialize in SAP solutions, cybersecurity services, IT workforce solutions, and Integration services, helping organizations achieve scalability, resilience, and operational excellence.";

export type Office = {
  label: string;
  /** Display lines, in order. */
  lines: string[];
  /** schema.org PostalAddress fields. */
  postal: {
    streetAddress: string;
    addressLocality: string;
    addressRegion?: string;
    addressCountry: string;
  };
};

export const OFFICES: Office[] = [
  {
    label: "India",
    lines: ["Kavuri Hills Rd, RBI Colony, Phase 2,", "Kavuri Hills, Madhapur,", "Hyderabad, India"],
    postal: {
      streetAddress: "Kavuri Hills Rd, RBI Colony, Phase 2, Kavuri Hills",
      addressLocality: "Madhapur, Hyderabad",
      addressCountry: "IN",
    },
  },
  {
    label: "USA",
    lines: ["854 Oasis Ct,", "Hayward, California,", "USA"],
    postal: {
      streetAddress: "854 Oasis Ct",
      addressLocality: "Hayward",
      addressRegion: "CA",
      addressCountry: "US",
    },
  },
];

/**
 * WhatsApp deep link. wa.me wants the number with no "+" and no separators;
 * the prefilled text saves the visitor writing the first line.
 */
export const WHATSAPP_URL =
  "https://wa.me/918143344334?text=" +
  encodeURIComponent("Hi IntaGrit, I'd like to talk about a project.");

export type Phone = { label: string; display: string; e164: string };

export const PHONES: Phone[] = [
  { label: "India", display: "+91 8143 344 334", e164: "+918143344334" },
  { label: "USA", display: "+1 510 760 8716", e164: "+15107608716" },
];

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/intagrit/" },
  { label: "X", href: "https://x.com/IntaGrit" },
  { label: "Facebook", href: "https://www.facebook.com/people/IntaGrit-Technology/100078055846182/" },
];
