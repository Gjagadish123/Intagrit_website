export type Project = {
  slug: string;
  name: string;
  tagline: string;
  domain: string;
  summary: string;
  overview: string[];
  features: { title: string; body: string }[];
  facts: { label: string; value: string }[];
  image: string;
  alt: string;
  tint: string;
  featured?: boolean;
  /** Public site, when the product has one. */
  url?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "inkrita",
    name: "Inkrita",
    tagline: "Field sales automation, from morning check-in to evening report",
    domain: "Field Sales SaaS",
    summary:
      "A mobile app for field reps and a live dashboard for managers, covering attendance, routes, customer visits, orders, and reports on one platform.",
    overview: [
      "Field sales teams are hard to see from the office. Inkrita digitizes the entire field operation: reps work from a mobile app, and managers watch attendance, routes, visits, and orders on a live dashboard.",
      "The product follows the shape of a rep's day, from OTP login and attendance through route plans, customer visits, and orders, so the day's report builds itself as the work gets done.",
    ],
    features: [
      { title: "A rep's whole day in one app", body: "OTP login, attendance check-in and check-out, the daily route plan, visit updates, new customers, and orders taken on the spot." },
      { title: "Live manager dashboard", body: "Attendance, route and visit tracking, order status, leave approvals, and notifications, with search, filters, and export." },
      { title: "Routes and territories", body: "Plan routes, assign territories, and track which planned customer visits were completed." },
      { title: "Reports that write themselves", body: "Monthly performance reports built from daily field activity instead of end-of-month spreadsheets." },
    ],
    facts: [
      { label: "Capabilities", value: "12" },
      { label: "Field app", value: "Android" },
      { label: "Team size", value: "10 to 1,000+ reps" },
      { label: "Setup", value: "Days, not months" },
    ],
    image: "/images/work/inkrita.webp",
    alt: "Inkrita manager dashboard showing attendance, visits, orders, and live employee activity",
    tint: "#0f2a42",
    featured: true,
    url: "https://inkrita.com/",
  },
  {
    slug: "fitmark",
    name: "Fitmark",
    tagline: "All-in-one gym & personal-training operations platform",
    domain: "Fitness SaaS",
    summary:
      "A connected suite — owner console, trainer app, and member app — running memberships, PT scheduling, revenue dashboards, and AI meal plans for multi-branch gyms.",
    overview: [
      "Gym owners were running operations across spreadsheets, WhatsApp, and paper registers. Fitmark replaces all of it with one connected system: a web console for owners and managers, a mobile app for trainers, and a member app — each seeing exactly what its role needs.",
      "The suite spans eight applications sharing one product language, from the admin console to an automated App Store screenshot pipeline, hardened with crash reporting and a disciplined release process.",
    ],
    features: [
      { title: "Role-based operations", body: "Admin, manager, trainer, and member roles with secure sign-in — every dashboard scoped to what that role runs." },
      { title: "PT scheduling & renewals", body: "Session plans, group sessions, time-slot scheduling, and renewal pipelines that keep trainer calendars full." },
      { title: "Revenue & attendance dashboards", body: "Expiring-membership alerts, expense tracking, and PDF/Excel exports owners actually send to accountants." },
      { title: "AI meal & workout plans", body: "Generated plans trainers assign and members follow, with body-measurement progress tracking." },
    ],
    facts: [
      { label: "Applications in suite", value: "8" },
      { label: "User roles", value: "4" },
      { label: "Platforms", value: "Web + mobile" },
      { label: "Plans", value: "AI meal & workout" },
    ],
    image: "/images/work/fitmark.webp",
    alt: "Fitmark — athlete training in a gym with performance tracking",
    tint: "#1d2e26",
    featured: true,
  },
  {
    slug: "tazameat",
    name: "TazaMeat",
    tagline: "Fresh meat & seafood e-commerce with same-day delivery",
    domain: "D2C E-Commerce",
    summary:
      "A complete D2C storefront — browsing to checkout to doorstep tracking — with rewards, referrals, and a multi-store admin back office.",
    overview: [
      "Fresh meat is an unforgiving category: inventory changes daily, delivery windows are tight, and trust decides repeat orders. TazaMeat handles the full journey — catalog, cart, checkout, payment status, and live order tracking — backed by an admin console for orders, products, customers, and multiple stores.",
      "The platform is hardened for production traffic, and the storefront ships with rewards, referral programs, contests, and technical SEO.",
    ],
    features: [
      { title: "Full commerce journey", body: "Product discovery, cart, checkout, payment status, wishlists, and live order tracking in one flow." },
      { title: "Rewards & referrals", body: "Points, referral programs, and contests that turn one-time buyers into weekly customers." },
      { title: "Multi-store back office", body: "Orders, products, customers, reviews, reports, and settings — per store, in one admin." },
      { title: "Production-hardened backend", body: "Rate limiting, secure defaults, and transactional email flows built for real traffic." },
    ],
    facts: [
      { label: "Storefront modules", value: "12+" },
      { label: "Admin surfaces", value: "9" },
      { label: "Delivery", value: "Same day" },
      { label: "Loyalty", value: "Rewards + referrals" },
    ],
    image: "/images/work/tazameat.webp",
    alt: "TazaMeat storefront showing fresh prawns, dried fish, and ready-to-cook chicken",
    tint: "#2a1422",
    featured: true,
    url: "https://taazameatonline.com/",
  },
  {
    slug: "surgical-logistics",
    name: "Surgical Case Logistics",
    tagline: "Multi-tenant platform coordinating surgical cases and implant inventory",
    domain: "Healthcare Logistics",
    summary:
      "Hospitals, doctors, delivery partners, and implant stock coordinated from case booking through delivery and billing — with strict tenant isolation.",
    overview: [
      "Surgical supply chains run on phone calls and hope. This platform gives every actor — coordinators, doctors, delivery partners, collections — a role-scoped view of the same case as it moves from booking through delivery to billing.",
      "The backend enforces tenant scoping on every function, with cross-organization rejection covered by tests, an audit log on sensitive actions, and scheduled jobs handling the recurring work.",
    ],
    features: [
      { title: "Case lifecycle", body: "Booking, product allocation, delivery trips, and billing modeled as one auditable flow." },
      { title: "Role-scoped mobile app", body: "Coordinator, doctor, delivery, and collection roles each get their own routes — plus live delivery tracking." },
      { title: "Strict tenant isolation", body: "Mandatory org scoping in every backend function, verified by cross-org rejection tests." },
      { title: "Tested backend", body: "Near-complete test coverage across cases, trips, billing, and audit modules." },
    ],
    facts: [
      { label: "User roles", value: "5" },
      { label: "Audit log", value: "Sensitive actions" },
      { label: "Backend coverage", value: "Near-complete" },
      { label: "Platforms", value: "Web + mobile" },
    ],
    image: "/images/work/surgical-logistics.webp",
    alt: "Surgical Case Logistics — surgical team in an operating theatre",
    tint: "#1a2430",
    featured: true,
  },
  {
    slug: "dpms",
    name: "DPMS",
    tagline: "District project-monitoring platform for a Collectorate",
    domain: "GovTech",
    summary:
      "Government projects, roads, and public works tracked on live maps for the East Godavari District Collector's office — from fund allocation to completion.",
    overview: [
      "District administrations track hundreds of projects across departments, and status meetings run on stale spreadsheets. DPMS puts every project — roads, ghats, temples, flagship programs — on a live map with its funds, stage, and responsible department attached.",
      "Roads are drawn directly on the map with KML import, elevation profiles, and fly-along animations; the Collector assigns tasks to departments and every action lands in an audit log.",
    ],
    features: [
      { title: "Project workflow", body: "Planned → Sanctioned → Ongoing → Completed stages with fund allocation tracked per project." },
      { title: "Live road mapping", body: "Route drawing, KML import, heatmaps, elevation profiles, and fly-along animations on live maps." },
      { title: "Flagship programs", body: "Multi-year programs with periodic targets rolled up across departments." },
      { title: "Accountability built in", body: "Collector-to-department task assignment, activity audit log, and PDF/Excel exports for review meetings." },
    ],
    facts: [
      { label: "Client", value: "District Collectorate" },
      { label: "Feature modules", value: "6" },
      { label: "Mapping", value: "Live maps + KML" },
      { label: "Exports", value: "PDF / Excel" },
    ],
    image: "/images/work/dpms.webp",
    alt: "DPMS — aerial view of city infrastructure and roads at dusk",
    tint: "#1d2233",
    featured: true,
  },
  {
    slug: "beehr",
    name: "BeeHR",
    tagline: "White-labelled, multi-tenant HRMS SaaS",
    domain: "HR Tech",
    summary:
      "Employee records, attendance, leave, payroll, and recruitment in one white-labelled system — with per-organization database isolation.",
    overview: [
      "BeeHR gives growing companies a complete HR system without enterprise pricing: employee records, attendance, leave, assets, recruitment, and helpdesk in one platform, white-labelled per customer.",
      "Attendance capture goes beyond punch-cards — biometric devices, face detection, and geofencing — and the SaaS layer provisions an isolated database per organization, deployed behind a secure gateway.",
    ],
    features: [
      { title: "Full HR core", body: "Employee records, attendance, leave, assets, recruitment, and helpdesk as one integrated system." },
      { title: "Modern attendance capture", body: "Biometric device integration, face detection, and geofencing for distributed teams." },
      { title: "True tenant isolation", body: "A provisioned database per organization — not row-level flags — with documented runbooks." },
      { title: "Automations", body: "Scheduled jobs and HR automations that handle the recurring administrative load." },
    ],
    facts: [
      { label: "Modules", value: "30+" },
      { label: "Tenancy model", value: "DB per org" },
      { label: "Attendance", value: "Biometric + geofence" },
      { label: "Mobile", value: "Companion app" },
    ],
    image: "/images/work/beehr.webp",
    alt: "BeeHR — HR platform dashboard on a developer workstation",
    tint: "#2e2a1d",
  },
  {
    slug: "hellocare",
    name: "HelloCare",
    tagline: "Home-healthcare marketplace with an ops verification console",
    domain: "HealthTech",
    summary:
      "Patients matched with verified caregiving attendants — registration funnels for both sides, and a 14-screen ops console for verification, assignment, and payments.",
    overview: [
      "Families hiring home care need trust more than convenience. HelloCare pairs patient and attendant registration funnels with an internal operations console where every attendant is verified through a documented KYC workflow before assignment.",
      "The ops console covers the full marketplace back office: attendants, patient requests, assignments, verification, payments, reports, and contact requests.",
    ],
    features: [
      { title: "Two-sided funnels", body: "Dedicated registration flows for patients and attendants, each collecting what matching needs." },
      { title: "KYC verification", body: "A documented verification workflow with usage tracking before any attendant is assigned." },
      { title: "Ops back office", body: "14 admin screens covering assignments, payments, reports, and the daily marketplace queue." },
      { title: "Companion services", body: "The Thodu companion-care service and business consultancy funnels on the public site." },
    ],
    facts: [
      { label: "Admin screens", value: "14" },
      { label: "Applications", value: "3" },
      { label: "Workflow", value: "Documented KYC" },
      { label: "Domain", value: "Home healthcare" },
    ],
    image: "/images/work/hellocare.webp",
    alt: "HelloCare — healthcare professional reviewing patient information on a tablet",
    tint: "#1d2e2c",
  },
  {
    slug: "word-weaver",
    name: "Word Weaver",
    tagline: "Document automation studio — template in, hundreds of documents out",
    domain: "Productivity",
    summary:
      "Upload a Word template and a spreadsheet; get hundreds of branded, letterheaded documents as DOCX or PDF — entirely in the browser.",
    overview: [
      "Back offices lose days to mail-merge: the same letter, hundreds of names, one shared template someone breaks monthly. Word Weaver turns a DOCX template plus a spreadsheet into a batch of finished, letterheaded documents in minutes.",
      "The entire pipeline — DOCX parsing, merging, letterhead composition, PDF rendering — runs client-side, so sensitive documents never leave the machine.",
    ],
    features: [
      { title: "Template-driven merge", body: "Existing Word templates work as-is — placeholders map to spreadsheet columns with a live preview." },
      { title: "Letterhead engine", body: "Branded letterheads composed onto every page, uploaded once and reused." },
      { title: "DOCX and PDF output", body: "Batch export in either format, generated and zipped in the browser." },
      { title: "Zero-server privacy", body: "No backend: documents are parsed, merged, and rendered entirely client-side." },
    ],
    facts: [
      { label: "Processing", value: "100% client-side" },
      { label: "Formats", value: "DOCX + PDF" },
      { label: "Batch size", value: "Hundreds/run" },
      { label: "Input", value: "Word + spreadsheet" },
    ],
    image: "/images/work/word-weaver.webp",
    alt: "Word Weaver — fountain pen over printed business documents",
    tint: "#2b2620",
  },
  {
    slug: "gip-properties",
    name: "GIP Properties",
    tagline: "Marketing & property showcase for a real-estate developer",
    domain: "Real Estate",
    summary:
      "A motion-driven brand site with browsable projects, property detail pages, gallery, and enquiry capture for a property developer.",
    overview: [
      "GIP Properties needed a site that sells confidence in concrete: construction standards, principles, and completed projects presented with editorial calm rather than listing-portal noise.",
      "The site pairs smooth-scroll storytelling with practical surfaces — property listings, detail pages, gallery, and enquiry forms that feed the sales pipeline.",
    ],
    features: [
      { title: "Brand storytelling", body: "Smooth-scroll homepage walking visitors through story, standards, principles, and stats." },
      { title: "Property surfaces", body: "Listings, per-property detail pages, and a gallery built for browsing, not searching." },
      { title: "Enquiry capture", body: "Contact forms and popup enquiry flows feeding directly to the sales team." },
      { title: "Motion with restraint", body: "Smooth scrolling and animation used for pacing, not spectacle." },
    ],
    facts: [
      { label: "Page templates", value: "6" },
      { label: "Sections", value: "Editorial per-file" },
      { label: "Enquiries", value: "Forms + popups" },
      { label: "Domain", value: "Real estate" },
    ],
    image: "/images/work/gip-properties.webp",
    alt: "GIP Properties — modern glass building facade",
    tint: "#20242b",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
