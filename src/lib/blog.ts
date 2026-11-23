import { getProject, type Project } from "@/lib/projects";

export type BlogSection = { heading: string; paragraphs: string[] };

export type BlogPost = {
  /** Same slug as the project the story is about. */
  slug: string;
  title: string;
  excerpt: string;
  sections: BlogSection[];
  project: Project;
};

/**
 * One story per project. Every claim here traces back to lib/projects.ts or, for
 * Inkrita, to inkrita.com. Keep it that way: no invented client results, and no
 * publish dates until there are real ones to show.
 */
const POSTS: Omit<BlogPost, "project">[] = [
  {
    slug: "inkrita",
    title: "Inkrita: taking field sales off paper and out of guesswork",
    excerpt:
      "How we shaped a field sales platform around a rep's actual day, from OTP login in the morning to the manager's report at night.",
    sections: [
      {
        heading: "The problem with running a field team from the office",
        paragraphs: [
          "Field sales teams are hard to see. Reps spend the day on the road, and managers piece the picture together from phone calls, paper order books, and spreadsheets filled in after the fact. By the time the numbers arrive, the day they describe is already over.",
          "Inkrita closes that gap with one platform: a mobile app for the people in the field and a live dashboard for the people managing them.",
        ],
      },
      {
        heading: "Designed around the rep's day",
        paragraphs: [
          "We started from the sequence a rep actually follows. Log in with a mobile number and an OTP. Mark attendance. Open the day's route plan. Visit a customer, add them if they are new, take the order on the spot, and submit the day's work in one tap.",
          "That order matters. Each step produces the data the next one needs, so reporting never becomes a separate job at the end of the day. The record builds itself while the work gets done, and the app runs on any Android smartphone.",
        ],
      },
      {
        heading: "What managers get",
        paragraphs: [
          "Everything the field submits flows into the admin dashboard: live attendance, route and visit tracking, order status, and leave approvals. Search and filters answer specific questions quickly, and monthly performance reports and exports replace the end-of-month scramble.",
          "Routes and territories are planned in the same place, so the plan and the result sit side by side.",
        ],
      },
      {
        heading: "One rhythm across industries",
        paragraphs: [
          "Inkrita is built for FMCG and retail distribution, pharma and medical reps, dealer and distributor networks, manufacturing sales teams, wholesale and supply businesses, and service-based field teams.",
          "They sell very different things, but they share the same daily rhythm of attendance, routes, visits, and orders. That shared rhythm is what lets one platform serve teams from 10 reps to more than 1,000.",
        ],
      },
    ],
  },
  {
    slug: "fitmark",
    title: "Fitmark: one gym, four roles, and a suite of eight applications",
    excerpt:
      "Gym owners were running their business across spreadsheets, WhatsApp, and paper registers. Here is how we replaced all three with one connected system.",
    sections: [
      {
        heading: "Where gyms actually lose time",
        paragraphs: [
          "Ask a gym owner where the business lives and the honest answer is everywhere. Memberships sit in a spreadsheet, trainer schedules on WhatsApp, payments in a paper register. Each works on its own. Together they make simple questions hard: who expires this week, which trainer has room, what came in this month.",
        ],
      },
      {
        heading: "Give every role its own view",
        paragraphs: [
          "Fitmark is built around four roles: admin, manager, trainer, and member. A web console serves owners and managers, a mobile app serves trainers, and a member app serves the people training. Secure sign-in scopes every dashboard to what that role runs.",
          "Role separation sounds like a permissions detail, but it decides whether people use the product. A trainer opening the app wants today's sessions, not a revenue chart.",
        ],
      },
      {
        heading: "The features that earn their place",
        paragraphs: [
          "PT scheduling covers session plans, group sessions, and time slots, with renewal pipelines that keep trainer calendars full. Owners get revenue and attendance dashboards, expiring-membership alerts, expense tracking, and PDF and Excel exports they can send straight to an accountant.",
          "Trainers assign AI-generated meal and workout plans, and members follow them alongside body-measurement progress tracking.",
        ],
      },
      {
        heading: "Keeping eight applications consistent",
        paragraphs: [
          "The suite spans eight applications that share one product language, down to an automated App Store screenshot pipeline. At that size, release discipline matters as much as features. Crash reporting, error handling, and a disciplined release process are what keep a multi-app product shippable as it grows.",
        ],
      },
    ],
  },
  {
    slug: "tazameat",
    title: "TazaMeat: what selling fresh meat online demands from e-commerce",
    excerpt:
      "Inventory changes daily, delivery windows are tight, and trust decides the repeat order. A look at building a D2C store for an unforgiving category.",
    sections: [
      {
        heading: "An unforgiving category",
        paragraphs: [
          "Most online stores can absorb a slow day in the warehouse. Fresh meat and seafood cannot. Inventory changes daily, same-day delivery leaves little slack, and a single bad order can end a customer relationship. The storefront has to be clear about what is available and where every order is.",
        ],
      },
      {
        heading: "The whole journey in one flow",
        paragraphs: [
          "TazaMeat handles product discovery, cart, checkout, payment status, wishlists, and live order tracking as one continuous experience, so a customer is never left guessing what happens after they pay.",
        ],
      },
      {
        heading: "Turning a first order into a habit",
        paragraphs: [
          "Fresh food is a repeat purchase, so retention is part of the product. Points, referral programs, and contests give customers a reason to come back, while technical SEO on the storefront helps new customers find it in the first place.",
        ],
      },
      {
        heading: "The back office behind it",
        paragraphs: [
          "An admin console manages orders, products, customers, reviews, reports, and settings per store, so several stores run from one place.",
          "The backend is hardened for real traffic with rate limiting and secure defaults, and transactional emails keep customers informed at every step.",
        ],
      },
    ],
  },
  {
    slug: "surgical-logistics",
    title: "Surgical Case Logistics: tenant isolation you can prove with tests",
    excerpt:
      "Hospitals, doctors, delivery partners, and implant stock coordinated on one platform, with a backend built to refuse data leaks between organizations.",
    sections: [
      {
        heading: "A supply chain that ran on phone calls",
        paragraphs: [
          "A surgical case depends on the right implants reaching the right place at the right time. Coordinators, doctors, delivery partners, and collections staff each hold a piece of that process, and too often the pieces are connected by phone.",
        ],
      },
      {
        heading: "One case, many roles",
        paragraphs: [
          "The platform models booking, product allocation, delivery trips, and billing as a single auditable flow. Every actor sees the same case through a role-scoped view.",
          "The mobile app gives coordinator, doctor, delivery, and collection roles their own routes, with live delivery tracking along the way.",
        ],
      },
      {
        heading: "Isolation as a rule, not a convention",
        paragraphs: [
          "In a multi-tenant healthcare product, one organization seeing another's data is the failure you cannot afford. So organization scoping is mandatory in every backend function.",
          "We did not stop at the rule. Cross-organization rejection is covered by tests, which means the guarantee is checked rather than assumed.",
        ],
      },
      {
        heading: "A backend that is tested end to end",
        paragraphs: [
          "Cases, trips, billing, and audit modules carry near-complete test coverage. An audit log records sensitive actions, and scheduled jobs handle the recurring work. A single shared codebase keeps the web and mobile applications moving together.",
        ],
      },
    ],
  },
  {
    slug: "dpms",
    title: "DPMS: putting a district's public works on a live map",
    excerpt:
      "How a project-monitoring platform gave a District Collectorate one current view of its roads, ghats, temples, and flagship programs.",
    sections: [
      {
        heading: "Status meetings built on stale spreadsheets",
        paragraphs: [
          "A district administration tracks hundreds of projects across departments. When status lives in spreadsheets, every review starts with the same question: whose numbers are current? DPMS, built for the East Godavari District Collector's office, replaces that with a single live record.",
        ],
      },
      {
        heading: "Every project has a place and a stage",
        paragraphs: [
          "Each project, whether a road, a ghat, a temple, or a flagship program, sits on a live map with its funds, stage, and responsible department attached. Work moves through Planned, Sanctioned, Ongoing, and Completed, with fund allocation tracked per project.",
        ],
      },
      {
        heading: "Roads are drawn, not described",
        paragraphs: [
          "A road is hard to explain in a table cell. In DPMS, routes are drawn directly on the map or imported from KML files, with heatmaps, elevation profiles, and fly-along animations that make a stretch of road easy to discuss in a meeting.",
        ],
      },
      {
        heading: "Accountability by design",
        paragraphs: [
          "The Collector assigns tasks directly to departments, and every action lands in an activity audit log. Multi-year flagship programs roll their periodic targets up across departments, and PDF and Excel exports turn the current state into documents ready for review.",
        ],
      },
    ],
  },
  {
    slug: "beehr",
    title: "BeeHR: why every customer gets its own database",
    excerpt:
      "The tenancy decision at the heart of a white-labelled HRMS, and what it means for companies trusting a platform with their employee records.",
    sections: [
      {
        heading: "A complete HR system for growing companies",
        paragraphs: [
          "BeeHR gives growing companies a full HR system without enterprise pricing: employee records, attendance, leave, assets, recruitment, and helpdesk in one platform, white-labelled for each customer.",
        ],
      },
      {
        heading: "The tenancy decision",
        paragraphs: [
          "Many SaaS products keep every customer in shared tables and separate them with a column. It is simple and cheap, and one missed filter can expose the wrong company's data. HR records are among the most sensitive data a business holds, so BeeHR provisions an isolated database for each organization.",
          "The trade-off is real: more databases to provision and operate, which is why the platform comes with documented runbooks. For this product, stronger isolation was worth that cost.",
        ],
      },
      {
        heading: "Attendance beyond the punch card",
        paragraphs: [
          "Distributed teams do not all walk past the same machine. BeeHR supports biometric device integration, face detection, and geofencing, so attendance can be captured in the way each workplace actually operates.",
        ],
      },
      {
        heading: "Built to carry the routine work",
        paragraphs: [
          "Scheduled jobs and HR automations take on the recurring administrative load. The platform spans more than 30 modules, runs behind a secure gateway, and comes with a companion mobile app.",
        ],
      },
    ],
  },
  {
    slug: "hellocare",
    title: "HelloCare: when trust is the product",
    excerpt:
      "Families hiring home care need confidence before convenience. How a verification workflow became the centre of a healthcare marketplace.",
    sections: [
      {
        heading: "Home care is a decision about trust",
        paragraphs: [
          "Inviting a caregiver into your home is nothing like ordering a service on an app. Families need to know who is coming before they care how quickly that person can arrive. HelloCare was designed with that order of priorities.",
        ],
      },
      {
        heading: "Two sides, two funnels",
        paragraphs: [
          "Patients and attendants need different things from registration, so each side gets a dedicated flow that collects exactly what matching requires. The public site also carries the Thodu companion-care service and business consultancy funnels.",
        ],
      },
      {
        heading: "No verification, no assignment",
        paragraphs: [
          "Every attendant passes through a documented KYC workflow before any assignment. Making verification a required step in the system, rather than a policy people are asked to remember, is what makes the promise to families dependable.",
        ],
      },
      {
        heading: "The console that runs the marketplace",
        paragraphs: [
          "Behind the public site, a 14-screen operations console covers the full back office: attendants, patient requests, assignments, verification, payments, reports, and contact requests. The daily marketplace queue lives in one place.",
        ],
      },
    ],
  },
  {
    slug: "word-weaver",
    title: "Word Weaver: a document pipeline with no server at all",
    excerpt:
      "Upload a Word template and a spreadsheet, get hundreds of finished documents, and never let a sensitive file leave your machine.",
    sections: [
      {
        heading: "The mail-merge that keeps breaking",
        paragraphs: [
          "Back offices lose days to the same job: one letter, hundreds of names, and a shared template someone breaks every month. Word Weaver turns a DOCX template and a spreadsheet into a batch of finished, letterheaded documents in minutes.",
        ],
      },
      {
        heading: "Keep the template people already have",
        paragraphs: [
          "Nobody wants to rebuild their documents in a new tool. Existing Word templates work as they are, with placeholders mapped to spreadsheet columns and a live preview before anything is generated. A branded letterhead is uploaded once and composed onto every page.",
        ],
      },
      {
        heading: "Why everything runs in the browser",
        paragraphs: [
          "These documents often contain personal and financial details, so we removed the server from the design. DOCX parsing, merging, letterhead composition, and PDF rendering all happen client-side.",
          "With no backend receiving the files, there is nowhere for them to be stored, intercepted, or forgotten about.",
        ],
      },
      {
        heading: "From template to finished batch",
        paragraphs: [
          "The pipeline exports in DOCX or PDF, then generates and zips the whole batch in the browser, ready to download.",
        ],
      },
    ],
  },
  {
    slug: "gip-properties",
    title: "GIP Properties: selling confidence in concrete",
    excerpt:
      "A property developer's site that favours editorial calm over listing-portal noise, and still does the practical work of capturing enquiries.",
    sections: [
      {
        heading: "A brand problem before a listings problem",
        paragraphs: [
          "Buying from a property developer is an act of confidence. GIP Properties needed a site that presents its construction standards, principles, and completed projects with editorial calm, far from the noise of a listing portal.",
        ],
      },
      {
        heading: "Pacing the story",
        paragraphs: [
          "The homepage walks visitors through the company's story, standards, principles, and stats in a smooth-scroll sequence. Smooth scrolling and animation are used for pacing rather than spectacle, so the movement supports the message.",
        ],
      },
      {
        heading: "Practical surfaces underneath",
        paragraphs: [
          "Storytelling only goes so far when someone wants to see a specific home. Property listings, per-property detail pages, and a gallery are built for browsing, giving serious buyers the detail they came for.",
        ],
      },
      {
        heading: "Enquiries that reach the sales team",
        paragraphs: [
          "Contact forms and popup enquiry flows feed directly to the sales team, connecting the site's quiet confidence to the pipeline that pays for it.",
        ],
      },
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = POSTS.map((post) => {
  const project = getProject(post.slug);
  // Fail the build rather than ship an article with no project behind it.
  if (!project) throw new Error(`Blog post "${post.slug}" has no matching project`);
  return { ...post, project };
});

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
