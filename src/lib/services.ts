import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  Bot,
  Brain,
  Calculator,
  Cloud,
  Code2,
  Combine,
  Compass,
  Container,
  Database,
  FileSearch,
  GitBranch,
  Globe,
  LayoutDashboard,
  Link2,
  Network,
  Plug,
  Repeat,
  Rocket,
  ScanSearch,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Truck,
  UserCheck,
  Wifi,
  Users2,
  Wallet,
  Workflow,
  Wrench,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  long: string;
  tags: string[];
  deliverables: string[];
  /** Slug of a real project in lib/projects.ts that evidences this service. */
  proof?: string;
  /** Sub-heading for related services listed together, e.g. "Cloud security". */
  group?: string;
};

export type Pillar = {
  slug: string;
  title: string;
  intro: string;
  /** Chapter banner on /services. Sources are 4:3; the band center-crops. */
  image: string;
  imageAlt: string;
  services: Service[];
  /** A dark band after the services: benefits, approach, or outcomes. */
  outcomes?: {
    label: string;
    heading: string;
    intro?: string;
    items: { title: string; body?: string }[];
  };
  /**
   * A platform's own features, shown after the services as a grid of cards,
   * each with its sub-points. Used for SAP Integration Suite on Integration.
   */
  platform?: {
    label: string;
    heading: string;
    intro?: string;
    items: { title: string; body: string; points: { title: string; body: string }[] }[];
  };
  /** "Why IntaGrit" copy for this practice. */
  why?: string;
  /** Heading over the `why` copy. Defaults to "Why IntaGrit?". */
  whyHeading?: string;
  /** Button label under the "Why IntaGrit" copy. Defaults to "Talk to our team". */
  whyCta?: string;
};

export const PILLARS: Pillar[] = [
  {
    slug: "sap-btp",
    title: "SAP Business Technology Platform",
    intro:
      "IntaGrit helps organizations get the full value of SAP Business Technology Platform. We build intelligent applications, connect SAP and non-SAP systems, automate business processes, and turn data into decisions.",
    image: "/images/practice-sap-btp.webp",
    imageAlt: "An enterprise operations room, engineers facing a wall of SAP dashboards",
    // Grouped by the three outcomes SAP BTP is sold on (innovate, integrate,
    // transform), then the core platform capabilities that keep it running.
    services: [
      {
        slug: "application-development",
        group: "Innovate: build and extend applications",
        icon: Code2,
        title: "Application Development & Extension",
        short:
          "Modern business applications and side-by-side SAP extensions that keep your core clean and ready to upgrade.",
        long: "We build modern, user-centric business applications and extend SAP side-by-side with SAP Build, SAP Fiori, SAPUI5, and the Cloud Application Programming Model (CAP), keeping your core clean and ready to upgrade. Professional developers move faster with SAP Build Code and Joule's AI assistance, and ABAP teams build upgrade-safe cloud extensions with ABAP Cloud and RAP.",
        tags: ["SAP Build Code", "SAP Fiori & SAPUI5", "CAP", "ABAP Cloud & RAP"],
        deliverables: [
          "Custom SAP application development",
          "SAP Fiori and SAPUI5 applications",
          "SAP BTP extensions for S/4HANA",
          "CAP and RAP development",
          "Side-by-side, clean-core extensions",
          "Custom code migration",
        ],
      },
      {
        slug: "btp-integration",
        group: "Integrate: connect SAP and non-SAP systems",
        icon: Plug,
        title: "Integration & Interoperability",
        short:
          "SAP and non-SAP systems connected across hybrid and multi-cloud landscapes with SAP Integration Suite.",
        long: "We connect SAP and non-SAP systems across hybrid and multi-cloud landscapes. Our tools include SAP Integration Suite, Cloud Integration (CPI), API Management, and event-driven architecture, with AI-assisted insights to optimize connections and speed up time to value.",
        tags: ["SAP Integration Suite", "Cloud Integration (CPI)", "API Management"],
        deliverables: [
          "SAP and non-SAP integrations",
          "Event-driven integration",
          "API design and management",
          "SAP PI/PO migration and modernization",
        ],
      },
      {
        slug: "data-analytics",
        group: "Transform: data, AI, and automation",
        icon: Database,
        title: "Data & Analytics",
        short:
          "Enterprise data turned into insight with SAP Datasphere and SAP Analytics Cloud, from one trusted data foundation.",
        long: "We turn enterprise data into insight with SAP Datasphere and SAP Analytics Cloud (SAC), delivering reporting, planning, and advanced analytics from one trusted data foundation.",
        tags: ["SAP Datasphere", "SAP Analytics Cloud", "SAP BW/4HANA"],
        deliverables: [
          "Data modeling and management",
          "Enterprise reporting and dashboards",
          "Data integration and migration",
          "SAP BW and BW/4HANA integration",
        ],
      },
      {
        slug: "ai-intelligent-automation",
        group: "Transform: data, AI, and automation",
        icon: Sparkles,
        title: "AI & Intelligent Automation",
        short:
          "SAP Business AI and Joule put into everyday work to automate tasks and build smarter applications.",
        long: "We put SAP Business AI and Joule, SAP's AI copilot, into everyday work to automate tasks, increase productivity, and build smarter business applications.",
        tags: ["SAP Business AI", "Joule"],
        deliverables: [
          "SAP Business AI integration",
          "AI-enabled business applications",
          "Intelligent process automation",
          "AI-assisted workflows",
        ],
      },
      {
        slug: "process-automation",
        group: "Transform: data, AI, and automation",
        icon: Workflow,
        title: "Workflow & Process Automation",
        short:
          "Workflows, business rules, and low-code apps with SAP Build that business users can adopt quickly.",
        long: "We simplify operations with SAP Build Process Automation, covering workflows, business rules, and low-code/no-code solutions that business users can adopt quickly. With SAP Build Apps and SAP Build Work Zone, business teams can also create their own apps and business sites, within the governance your IT team sets.",
        tags: ["SAP Build Process Automation", "SAP Build Apps", "SAP Build Work Zone"],
        deliverables: [
          "Workflow management",
          "Business process automation",
          "Low-code and no-code applications",
          "Business sites and launchpads",
          "Governance and citizen-developer enablement",
          "Digital process optimization",
        ],
      },
      {
        slug: "application-lifecycle-management",
        group: "Run: core platform capabilities",
        icon: GitBranch,
        title: "Application Lifecycle Management",
        short:
          "End-to-end oversight of every application, from development and testing to deployment and monitoring.",
        long: "End-to-end oversight of every application, from development and testing to deployment and monitoring, using CI/CD and transport management.",
        tags: ["CI/CD", "Transport management"],
        deliverables: [
          "Development and test pipelines",
          "Automated deployment",
          "Transport management",
          "Application monitoring",
        ],
      },
      {
        slug: "security-identity",
        group: "Run: core platform capabilities",
        icon: ShieldCheck,
        title: "Security & Identity",
        short:
          "Enterprise-grade identity, access, and governance, so you can innovate without giving up control.",
        long: "Enterprise-grade identity and access management, authentication, and centralized governance, so you can innovate without giving up trust or control.",
        tags: ["Identity and access management", "Authentication", "Governance"],
        deliverables: [
          "Identity and access management",
          "Authentication setup",
          "Cloud security and governance",
        ],
      },
      {
        slug: "connectivity",
        group: "Run: core platform capabilities",
        icon: Link2,
        title: "Interoperability & Connectivity",
        short: "Secure, fast connections between cloud and on-premise systems.",
        long: "Secure, fast connections between cloud and on-premise systems, so your business can adapt and act quickly.",
        tags: ["Cloud and on-premise", "Hybrid", "Multi-cloud"],
        deliverables: [
          "Cloud to on-premise connectivity",
          "Hybrid and multi-cloud landscapes",
          "Secure system-to-system connections",
        ],
      },
      {
        slug: "administration-operations",
        group: "Run: core platform capabilities",
        icon: Server,
        title: "Administration & Operations",
        short:
          "Simple setup, centralized controls, and AI-driven monitoring that keep operations resilient and compliant.",
        long: "Simple setup and configuration, centralized controls, and AI-driven monitoring that reduce complexity and keep operations resilient and compliant.",
        tags: ["Setup and configuration", "Monitoring", "Compliance"],
        deliverables: [
          "BTP administration and operations",
          "Platform monitoring and optimization",
          "Centralized controls",
          "Operational support",
        ],
      },
    ],
    outcomes: {
      label: "Why IntaGrit for SAP BTP",
      heading: "Build, integrate, and scale with confidence.",
      intro:
        "Our SAP BTP services help you modernize your SAP landscape and innovate faster. We deliver secure, scalable, future-ready solutions on a clean-core architecture, across cloud, hybrid, and multi-cloud environments.",
      items: [
        {
          title: "End-to-end expertise",
          body: "Comprehensive SAP BTP development, integration, analytics, and support capabilities.",
        },
        {
          title: "Seamless integration",
          body: "Connect SAP and third-party enterprise applications.",
        },
        {
          title: "Clean-core approach",
          body: "Extend SAP solutions while keeping the flexibility to upgrade.",
        },
        {
          title: "Scalable solutions",
          body: "Flexible solutions that grow with your business.",
        },
        {
          title: "Business-focused innovation",
          body: "Technology solutions aligned with your business objectives.",
        },
        {
          title: "Ongoing support",
          body: "Implementation, enhancement, maintenance, and optimization services.",
        },
      ],
    },
    whyHeading: "Let's build what's next with SAP BTP",
    why: "Whether you are modernizing your SAP landscape, integrating enterprise applications, developing custom solutions, or exploring AI-driven innovation, IntaGrit can help you move forward. Connect with our SAP BTP experts to discuss your business requirements.",
    whyCta: "Talk to our SAP BTP experts",
  },
  {
    slug: "sap-analytics-cloud",
    title: "SAP Analytics Cloud (SAC)",
    intro:
      "Our SAP Analytics Cloud (SAC) practice helps organizations transform data into actionable insights and intelligent planning capabilities. We enable business leaders to move beyond traditional reporting and make faster, data-driven decisions with confidence.",
    image: "/images/practice-sap-analytics-cloud.webp",
    imageAlt: "Illuminated bar charts and a rising trend line on a dark analytics display",
    outcomes: {
      label: "One platform",
      heading: "Analytics, planning, and AI-driven insights together.",
      intro:
        "By combining analytics, planning, and AI-driven insights on a single platform, we help organizations improve business visibility, increase forecast accuracy, streamline decision-making, and align strategic objectives across the enterprise.",
      items: [
        {
          title: "Business visibility",
          body: "One view of performance across functions, from executive KPIs down to the detail behind them.",
        },
        {
          title: "Forecast accuracy",
          body: "Forecasts built on business drivers and live actuals, refreshed as conditions change.",
        },
        {
          title: "Faster decisions",
          body: "Leaders answer the next question themselves instead of waiting for another report.",
        },
        {
          title: "Strategic alignment",
          body: "Finance, sales, operations, and HR plan from the same assumptions and the same numbers.",
        },
      ],
    },
    why: "Our SAC experts bring deep experience in designing scalable analytics and planning solutions that deliver measurable business outcomes. From executive reporting to enterprise-wide planning transformations, we empower organizations to unlock the full value of their SAP investments.",
    services: [
      {
        slug: "sac-executive-dashboards",
        icon: LayoutDashboard,
        title: "Executive Dashboards and KPI Reporting",
        short:
          "Trusted KPIs and executive dashboards that leadership can act on without waiting for a report.",
        long: "We design SAC stories and analytic applications around the decisions each audience has to make: KPI definitions agreed up front, drill paths that answer the next question, and layouts that work on desktop and mobile. Reporting stops being a pile of static extracts and becomes a shared, governed view of the business.",
        tags: ["Stories", "KPI design", "Analytic applications", "Mobile"],
        deliverables: [
          "KPI and reporting requirements",
          "Executive dashboard design",
          "Drill-down stories and analytic applications",
          "Role-based access and publishing",
        ],
      },
      {
        slug: "sac-budgeting-forecasting",
        icon: Calculator,
        title: "Budgeting, Forecasting, and Scenario Planning",
        short:
          "Budgets and rolling forecasts in one model, with scenarios you can compare before you commit.",
        long: "SAC brings planning into the same place as reporting. We build planning models with version management, data actions, and approval workflows, so budgets and rolling forecasts move out of disconnected spreadsheets, and leaders can compare best, base, and worst cases side by side before they commit.",
        tags: ["Budgeting", "Rolling forecasts", "Scenario planning", "Version management"],
        deliverables: [
          "Planning model design",
          "Budget and forecast input forms",
          "Scenario and version management",
          "Approval workflows",
        ],
      },
      {
        slug: "sac-workforce-financial-planning",
        icon: Users2,
        title: "Workforce and Financial Planning",
        short: "Headcount, compensation, and financial plans that stay connected to each other.",
        long: "People costs are often the largest line in the budget and among the hardest to plan. We build workforce planning for headcount, hiring, and compensation, and connect it to financial planning for the P&L, balance sheet, and cash flow, so a change in one plan shows up in the other.",
        tags: ["Headcount planning", "Compensation", "P&L", "Cash flow"],
        deliverables: [
          "Workforce planning model",
          "Headcount and cost drivers",
          "Financial statement planning",
          "Plan-to-actual variance reporting",
        ],
      },
      {
        slug: "sac-revenue-expense-fund",
        icon: Wallet,
        title: "Revenue, Expense, and Fund Management Planning",
        short:
          "Driver-based revenue and expense plans, with funds tracked from allocation to spend.",
        long: "We model revenue from the drivers that move it, such as volume, price, and mix, and plan operating expenses by cost center. For organizations that budget by fund or grant, we build fund management planning that tracks allocation, commitments, and spend against each fund.",
        tags: ["Driver-based planning", "Operating expenses", "Cost centers", "Fund management"],
        deliverables: [
          "Revenue driver models",
          "Expense planning by cost center",
          "Fund allocation and tracking",
          "Allocation and spreading logic",
        ],
      },
      {
        slug: "sac-connected-planning",
        icon: Network,
        title: "Connected Planning Across Business Functions",
        short:
          "Finance, sales, operations, and HR planning in one connected model instead of separate spreadsheets.",
        long: "When each department plans in its own spreadsheet, the plans rarely agree. Connected planning links sales, operations, workforce, and finance plans in SAC, so an assumption changed in one function flows through to the others and the whole enterprise works from one set of numbers.",
        tags: ["Cross-functional planning", "Sales and operations", "Shared drivers", "Single source of truth"],
        deliverables: [
          "Connected planning architecture",
          "Cross-model data actions",
          "Shared master data and dimensions",
          "Planning calendar and process design",
        ],
      },
      {
        slug: "sac-ai-insights",
        icon: Sparkles,
        title: "AI-Assisted Analytics and Business Insights",
        short: "Forecasts, smart insights, and plain-language questions built on your own data.",
        long: "Using SAC's predictive scenarios and AI-assisted analytics, we help teams forecast trends, find the drivers behind a number, and ask questions in plain language. We validate models against your history and feed the results into dashboards and plans, where people can act on them.",
        tags: ["Predictive scenarios", "Smart Insights", "Smart Discovery", "Natural language queries"],
        deliverables: [
          "Use-case identification",
          "Predictive model build and validation",
          "Smart Insights configuration",
          "Forecasts embedded in planning",
        ],
      },
      {
        slug: "sac-sap-integration",
        icon: Database,
        title: "Integration with SAP S/4HANA, BW/4HANA, SAP Datasphere, and SuccessFactors",
        short: "Live and import connections to the SAP systems your numbers already live in.",
        long: "Analytics is only as credible as the data under it. We connect SAC to SAP S/4HANA, SAP BW/4HANA, SAP Datasphere, and SAP SuccessFactors through live or import connections, then build the models, hierarchies, and security that keep every dashboard and plan consistent.",
        tags: ["SAP S/4HANA", "SAP BW/4HANA", "SAP Datasphere", "SAP SuccessFactors"],
        deliverables: [
          "Connectivity architecture",
          "Live and import connections",
          "Data models and hierarchies",
          "Row-level security and governance",
        ],
      },
    ],
  },
  {
    slug: "sap-ariba",
    title: "SAP Ariba Solutions",
    intro:
      "IntaGrit offers comprehensive SAP Ariba solutions that empower your business to optimize procurement, sourcing, and supplier management. We enable seamless integration with SAP Ariba's cloud-based platform, ensuring streamlined operations and better collaboration across the supply chain.",
    image: "/images/practice-sap-ariba.webp",
    imageAlt: "A distribution warehouse aisle seen from a mezzanine, forklift mid-aisle",
    services: [
      {
        slug: "procurement-sourcing",
        icon: ShoppingCart,
        title: "Procurement & Sourcing Optimization",
        short:
          "Automate procurement workflows, discover new suppliers, and manage spend effectively to drive efficiency and cost savings.",
        long: "We automate the procurement cycle end to end on SAP Ariba, from requisition through approval and purchase order, while opening sourcing events to a wider supplier pool and making spend visible enough to act on.",
        tags: ["Procure-to-pay", "Sourcing events", "Spend visibility"],
        deliverables: [
          "Automated procurement workflows",
          "Sourcing event configuration",
          "Supplier discovery process",
          "Spend analysis reporting",
        ],
      },
      {
        slug: "supplier-management",
        icon: ShieldCheck,
        title: "Supplier Management & Risk Mitigation",
        short:
          "Strengthen supplier relationships, track performance, and reduce risk with robust supplier management tools.",
        long: "Supplier lifecycle management on SAP Ariba, covering qualification, onboarding, segmentation, and performance tracking, with risk controls that surface concentration and compliance exposure before it interrupts supply.",
        tags: ["Supplier lifecycle", "Performance tracking", "Risk controls"],
        deliverables: [
          "Supplier qualification and onboarding",
          "Performance scorecards",
          "Risk and compliance monitoring",
          "Supplier segmentation model",
        ],
      },
      {
        slug: "supply-chain-collaboration",
        icon: Truck,
        title: "Supply Chain Collaboration",
        short:
          "Improve coordination between buyers and suppliers, streamline order processing, and keep inventory available through real-time communication.",
        long: "We connect buyers and suppliers on a shared view, streamlining order processing, confirming inventory availability, and replacing the email-and-spreadsheet loop with real-time communication both sides can act on.",
        tags: ["Order collaboration", "Inventory visibility", "Real-time updates"],
        deliverables: [
          "Buyer-supplier collaboration setup",
          "Order processing automation",
          "Inventory availability visibility",
          "Exception alerting",
        ],
      },
      {
        slug: "financial-supply-chain",
        icon: BarChart3,
        title: "Financial Supply Chain Management",
        short:
          "Manage cash flow and automate payment processing, billing, and financial reporting with SAP Ariba's financial tools.",
        long: "SAP Ariba's financial tools applied to working capital: automated invoicing and payment processing, accurate billing, and reporting that makes your cash position clear at any time rather than a monthly reconstruction.",
        tags: ["Invoice automation", "Payments", "Cash flow"],
        deliverables: [
          "Invoice and payment automation",
          "Billing process configuration",
          "Financial reporting setup",
          "Cash flow visibility",
        ],
      },
      {
        slug: "ariba-network",
        icon: Network,
        title: "Ariba Network Integration",
        short:
          "Connect with a global network of buyers and suppliers to expand your market reach and enable seamless transactions.",
        long: "We connect your systems to the Ariba Network so transactions run through one channel, expanding market reach on both sides while keeping documents, catalogues, and confirmations synchronized with your core ERP.",
        tags: ["Ariba Network", "Catalogues", "ERP sync"],
        deliverables: [
          "Ariba Network enablement",
          "Supplier onboarding to the network",
          "Catalogue management",
          "ERP transaction sync",
        ],
      },
    ],
  },
  {
    slug: "integration",
    title: "SAP Integration",
    intro:
      "Connect cloud and on-premises systems into one operating picture, eliminating silos and automating the workflows that cross application boundaries.",
    image: "/images/practice-integration.webp",
    imageAlt: "Fibre-optic patch cables routed in parallel runs across a data-hall panel",
    outcomes: {
      label: "Why IntaGrit",
      heading: "What our integration work delivers.",
      items: [
        { title: "Swift development and cost efficiency for a lower TCO" },
        { title: "Tangible, business-boosting results" },
        { title: "Agile innovation and faster digital transformation" },
        { title: "Packaged offerings with a customer-centric approach" },
        { title: "Clear, measurable MuleSoft ROI" },
        { title: "Streamlined maintenance and legacy modernization" },
      ],
    },
    platform: {
      label: "SAP Integration Suite features",
      heading: "Accelerate your integration journey with SAP Integration Suite (CPI).",
      intro:
        "At IntaGrit, we help organizations modernize their integration landscape through SAP Integration Suite (SAP CPI). Whether you are implementing new integrations, accelerating existing projects, or migrating from SAP PI/PO, our experts deliver secure, scalable, and future-ready integration solutions that drive business agility and operational efficiency.",
      items: [
        {
          title: "Cloud Integration",
          body: "Create and run integration flows across cloud, on-premise, and hybrid environments, for application-to-application (A2A), business-to-business (B2B), and business-to-government (B2G) use cases.",
          points: [
            {
              title: "3,200+ pre-built integrations",
              body: "Connect SAP and third-party applications and data sources faster.",
            },
            {
              title: "AI-assisted web interface",
              body: "Speed up your work with crowdsourced message-mapping recommendations.",
            },
          ],
        },
        {
          title: "Open Connectors",
          body: "Connect to more than 170 third-party applications and solutions, covering collaboration, messaging, CRM, help desk, and other scenarios.",
          points: [
            {
              title: "Ready-made connectors",
              body: "Standardized integration with third-party cloud applications.",
            },
            {
              title: "RESTful APIs and JSON",
              body: "Open data formats, whatever the architecture of the third-party service.",
            },
            {
              title: "Normalized data fields",
              body: "Common resource definitions across one or more third-party applications.",
            },
            {
              title: "Large-scale data handling",
              body: "Upload and download data in a normalized way, regardless of the underlying service.",
            },
            {
              title: "Modern cloud integration",
              body: "Move on from older on-premise integration tools such as SAP Process Orchestration.",
            },
          ],
        },
        {
          title: "API Management",
          body: "Secure, manage, and modernize your APIs with streamlined processes, an easy-to-use catalog, full documentation, and policies that protect against threats.",
          points: [
            {
              title: "Harmonized APIs",
              body: "Consistent URLs and APIs on your own custom domain, with Graph extending the SAP data model to connect third-party systems.",
            },
            {
              title: "API security",
              body: "Mitigate threats, manage traffic, and cache data at the edge with more than 40 pre-defined policies.",
            },
            {
              title: "Publish and monitor",
              body: "Publish and manage user-friendly APIs quickly, under your own domain and branding.",
            },
          ],
        },
        {
          title: "Integration Advisor",
          body: "A collaborative machine-learning approach to the critical challenges of B2B, A2A, and B2G integration.",
          points: [
            {
              title: "Standard message formats",
              body: "Work with many business partners across industry-standard message formats.",
            },
            {
              title: "Message-type definitions",
              body: "A library of pre-built, industry-standard message types speeds up implementation.",
            },
            {
              title: "Message implementation guidelines",
              body: "Define and document guidelines for industry-specific and geographic requirements.",
            },
            {
              title: "Faster message mapping",
              body: "Generate message-mapping artifacts from AI-driven mapping suggestions.",
            },
          ],
        },
        {
          title: "Trading Partner Management",
          body: "Create and manage trading partner profiles that capture the distinct B2B requirements of each partner.",
          points: [
            {
              title: "Simpler partner management",
              body: "Run B2B integration scenarios with many trading partners efficiently.",
            },
            {
              title: "Faster partner onboarding",
              body: "An intuitive, efficient onboarding process.",
            },
            {
              title: "Partner agreements",
              body: "Define relationships and organize the essential business transactions.",
            },
            {
              title: "Partner integration tracking",
              body: "Monitor your partner integrations so transactions run smoothly.",
            },
            {
              title: "Seamless data sharing",
              body: "Exchange business data with trading partners through cloud integration.",
            },
          ],
        },
        {
          title: "Edge Integration Cell",
          body: "Deploy and run SAP Integration Suite within your private cloud or on-premise landscape.",
          points: [
            {
              title: "Develop in the cloud",
              body: "Build and manage integrations with cloud-based tools, and manage them centrally.",
            },
            {
              title: "Private landscape data",
              body: "Run integrations inside your private landscape, so data does not have to go to the cloud.",
            },
            {
              title: "One integration platform",
              body: "A single technology for cloud and private-landscape integrations, with enterprise-grade capabilities throughout.",
            },
          ],
        },
      ],
    },
    services: [
      {
        slug: "sap-integration-suite",
        group: "SAP Integration Suite (CPI)",
        icon: Combine,
        title: "SAP CPI Implementation",
        short:
          "A modern integration platform connecting SAP and non-SAP applications across cloud, on-premise, and hybrid environments.",
        long: "Build a modern integration platform that connects SAP and non-SAP applications across cloud, on-premise, and hybrid environments. We design and run integration on SAP Integration Suite with API management, event-driven flows, and monitoring, so data moves securely and failures are visible rather than silent.",
        tags: ["Cloud Integration (CPI)", "API Management", "Event Mesh"],
        deliverables: [
          "SAP Integration Suite (CPI) implementation",
          "Integration architecture and landscape map",
          "SAP S/4HANA integrations",
          "SuccessFactors integration",
          "Ariba, Concur, and SAP CX integration",
          "API Management and Event Mesh",
          "B2B and EDI integrations",
          "Custom interface development",
        ],
      },
      {
        slug: "cpi-acceleration",
        group: "SAP Integration Suite (CPI)",
        icon: Rocket,
        title: "SAP CPI Acceleration",
        short:
          "Fast-track SAP integration with proven frameworks, accelerators, reusable templates, and best practices.",
        long: "Fast-track your SAP integration initiatives with proven frameworks, accelerators, reusable templates, and best practices.",
        tags: ["Accelerators", "Reusable templates", "Best practices"],
        deliverables: [
          "Rapid deployment frameworks",
          "Pre-built integration content",
          "Integration health assessment",
          "Performance optimization",
          "Monitoring and alerting setup",
          "Integration governance framework",
        ],
      },
      {
        slug: "pi-po-to-cpi-migration",
        group: "SAP Integration Suite (CPI)",
        icon: Repeat,
        title: "SAP PI/PO to CPI Migration",
        short:
          "Move from SAP Process Integration and Process Orchestration to SAP Integration Suite.",
        long: "Modernize your legacy integration landscape by moving from SAP Process Integration (PI) and Process Orchestration (PO) to SAP Integration Suite.",
        tags: ["SAP PI/PO", "SAP Integration Suite", "Migration"],
        deliverables: [
          "PI/PO landscape assessment",
          "Integration inventory and rationalization",
          "Migration strategy and roadmap",
          "Interface redevelopment and optimization",
          "End-to-end testing and validation",
          "Cutover and go-live support",
        ],
      },
      {
        slug: "cpi-managed-support",
        group: "SAP Integration Suite (CPI)",
        icon: Activity,
        title: "Managed Support & Optimization",
        short:
          "Proactive monitoring, issue resolution, and continuous improvement for reliable integration operations.",
        long: "Ensure reliable operations with proactive monitoring, issue resolution, and continuous improvement services.",
        tags: ["24x7 monitoring", "Incident management", "Continuous improvement"],
        deliverables: [
          "24x7 monitoring and support",
          "Performance tuning",
          "Incident management",
          "Interface enhancements",
          "Release and change management",
          "Platform administration",
        ],
      },
      {
        slug: "dell-boomi",
        group: "Dell Boomi and Jitterbit",
        icon: Link2,
        title: "Dell Boomi",
        short: "Boomi platform integration backed by data management, cloud, and API development expertise.",
        long: "With deep experience in Boomi platform integration, IntaGrit Technology combines strong knowledge of data management, cloud infrastructure, and API development. Our team integrates complex modules efficiently while keeping day-to-day operations running smoothly, delivering timely integrations that meet the highest standards.",
        tags: ["Boomi", "Data management", "API development"],
        deliverables: [
          "Boomi integration design",
          "Connector and process build",
          "Data mapping and transformation",
          "Operational monitoring",
        ],
      },
      {
        slug: "jitterbit",
        group: "Dell Boomi and Jitterbit",
        icon: Repeat,
        title: "Jitterbit",
        short: "Low-code integration across on-premises, legacy, and cloud applications using Harmony.",
        long: "Jitterbit's low-code integration platform simplifies connectivity across on-premises, legacy, and cloud applications. Using Harmony's pre-built, use-case-specific integrations, it keeps data flowing reliably between ERP, ITSM, and HCM platforms and destinations such as Salesforce and Coupa. Our Jitterbit experts build custom solutions with advanced data transformation and connectivity, enabling real-time data exchange that improves cross-platform functionality and business operations.",
        tags: ["Harmony", "Legacy systems", "Real-time exchange"],
        deliverables: [
          "Jitterbit Harmony setup",
          "Pre-built and custom integrations",
          "Advanced data transformation",
          "Real-time exchange monitoring",
        ],
      },
      {
        slug: "mulesoft-acceleration",
        group: "MuleSoft",
        icon: Rocket,
        title: "MuleSoft Acceleration",
        short: "Specialized tools and frameworks that speed up your MuleSoft integration projects.",
        long: "Our MuleSoft services cover a broad spectrum of integration and API management solutions, customized to your business's architecture and operational demands. MuleSoft Acceleration offers specialized tools and frameworks that expedite integration projects. Using automation and optimized workflows, we help you reach market faster, reducing delays and maximizing efficiency.",
        tags: ["API management", "Automation", "B2B integration"],
        deliverables: [
          "Acceleration frameworks and templates",
          "Automated build and deployment",
          "Reusable API assets",
          "Faster time-to-market",
        ],
      },
      {
        slug: "migration-to-mule",
        group: "MuleSoft",
        icon: Workflow,
        title: "Migration to MuleSoft",
        short: "A tested migration path to MuleSoft that keeps downtime to a minimum.",
        long: "We offer a seamless migration to MuleSoft, applying tested methodologies that minimize downtime and streamline integration. Our services include thorough system mapping, API restructuring, and architecture optimization, ensuring better operational performance after migration.",
        tags: ["System mapping", "API restructuring", "Low downtime"],
        deliverables: [
          "System mapping",
          "API restructuring",
          "Architecture optimization",
          "Low-downtime cutover",
        ],
      },
      {
        slug: "mulesoft-implementation",
        group: "MuleSoft",
        icon: Plug,
        title: "MuleSoft Implementation Services",
        short: "End-to-end MuleSoft support, from initial setup to go-live.",
        long: "Our MuleSoft implementation services provide end-to-end support, from initial setup to go-live, with every step aligned to your business goals for maximum efficiency and performance. Our expertise covers API management for seamless connectivity, automation to streamline processes, and B2B integration for smooth external partnerships, all on a robust and scalable architecture.",
        tags: ["API management", "Automation", "B2B integration"],
        deliverables: [
          "Platform setup",
          "Integration and API build",
          "B2B partner integration",
          "Go-live support",
        ],
      },
      {
        slug: "mule-3-to-4-migration",
        group: "MuleSoft",
        icon: Repeat,
        title: "Mule 3.x to 4.x Migration",
        short: "Upgrade to Mule 4 with minimal downtime and full use of its new capabilities.",
        long: "Our Mule 3.x to 4.x migration service delivers a seamless upgrade with minimal downtime. By using the advanced capabilities of Mule 4.x, such as enhanced data streaming, API management, and performance optimization, we help you transition smoothly while getting the most from the new platform.",
        tags: ["Mule 4", "Data streaming", "Performance"],
        deliverables: [
          "Mule 3 application inventory",
          "Code and configuration upgrade",
          "Data streaming and API improvements",
          "Regression testing and cutover",
        ],
      },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    intro:
      "Risk-based security across applications, infrastructure, and cloud, covering vulnerability assessment, penetration testing, hardening, and continuous monitoring by certified testers.",
    image: "/images/practice-cyber-security.webp",
    imageAlt: "A security analyst monitoring threat dashboards in a darkened operations centre",
    outcomes: {
      label: "Our approach",
      heading: "What we bring to every engagement.",
      intro:
        "From the first scoping call to the final retest, every security engagement follows the same thorough path, so you know exactly where you stand and what to fix first.",
      items: [
        {
          title: "Complete evaluation from start to finish",
          body: "Scoping, testing, analysis, and retesting, so nothing is left half-checked.",
        },
        {
          title: "Detailed and thorough reporting",
          body: "Every finding with its risk rating, evidence, and clear steps to fix it.",
        },
        {
          title: "High-level executive summary",
          body: "A plain-language view of your risk for leadership, boards, and auditors.",
        },
        {
          title: "Ongoing support and assistance",
          body: "We stay with your team while issues are fixed, and retest once they are resolved.",
        },
      ],
    },
    services: [
      {
        slug: "web-app-penetration-testing",
        group: "Penetration testing",
        icon: Globe,
        title: "Web Application Penetration Testing",
        short:
          "Find and fix the vulnerabilities in your web applications before attackers can exploit them.",
        long: "Web application penetration testing is an essential service for identifying and addressing vulnerabilities in web applications. By simulating cyber-attacks in a controlled environment, it reveals security flaws that malicious actors could exploit. Our comprehensive approach strengthens your web application by finding and fixing these vulnerabilities before they can be targeted in real attacks.",
        tags: ["Web applications", "Controlled attack simulation", "Remediation"],
        deliverables: [
          "Risk-rated vulnerability findings",
          "Reproduction steps and evidence",
          "Prioritized remediation guidance",
          "Retest after fixes",
        ],
      },
      {
        slug: "mobile-app-security-testing",
        group: "Penetration testing",
        icon: Smartphone,
        title: "Mobile Application Security Testing (iOS & Android)",
        short: "Manual and automated testing that protects the user data inside your mobile apps.",
        long: "Mobile application penetration testing discovers and addresses security weaknesses in mobile applications. Carried out manually or with automated tools, it evaluates the risk level of every vulnerability found. Our skilled penetration testers follow established techniques and best practices, so you can strengthen your iOS and Android apps and protect critical user data from breaches.",
        tags: ["iOS", "Android", "Manual and automated testing"],
        deliverables: [
          "iOS and Android app assessment",
          "Risk rating for each finding",
          "Data storage and transport review",
          "Remediation guidance and retest",
        ],
      },
      {
        slug: "api-security-assessment",
        group: "Penetration testing",
        icon: Plug,
        title: "API Security Assessment",
        short: "Certified testers attack your APIs the way real adversaries would, in a controlled environment.",
        long: "API penetration testing is a specialized procedure for evaluating the security of your APIs. Certified penetration testers simulate real-world attacks in a controlled environment to identify potential vulnerabilities. This testing is crucial for a secure IT ecosystem and for protecting the trust of your clients, partners, and vendors.",
        tags: ["APIs", "Real-world attack simulation", "Certified testers"],
        deliverables: [
          "API inventory and test plan",
          "Authentication and access testing",
          "Risk-rated findings",
          "Remediation guidance and retest",
        ],
      },
      {
        slug: "ai-ml-security",
        group: "Penetration testing",
        icon: Brain,
        title: "AI/ML & LLM Security",
        short: "AI and ML systems protect businesses, and they can be attacked too. We test them for that.",
        long: "Artificial Intelligence and Machine Learning now support everything from healthcare to everyday tasks like drafting emails, and AI-based security tools use ML to detect phishing and unknown malware. But AI and ML systems are themselves vulnerable. We test for adversarial attacks, data poisoning, model inversion, model stealing, privacy exposure, biased training data, and model decay, the weaknesses that lead to incorrect predictions, biased decisions, data leaks, and theft of proprietary models.",
        tags: ["Adversarial testing", "Data poisoning", "Model inversion", "LLM"],
        deliverables: [
          "AI/ML threat model",
          "Adversarial and prompt-injection testing",
          "Training-data and privacy review",
          "Model-decay monitoring plan",
        ],
      },
      {
        slug: "thick-client-security",
        group: "Penetration testing",
        icon: ScanSearch,
        title: "Thick Client Security",
        short: "Often overlooked in security testing, thick client applications can expose your entire system.",
        long: "Thick client applications have served businesses for years, and with hybrid infrastructure they have become attractive targets. Testing them means examining local and server-side processing as well as proprietary communication protocols. Our assessment starts with a risk-based analysis of your thick client software and server-side APIs, followed by comprehensive testing: automated scanning, configuration analysis, network traffic analysis, client- and server-side validation checks, and binary analysis to uncover business logic vulnerabilities.",
        tags: ["Desktop applications", "Proprietary protocols", "Binary analysis"],
        deliverables: [
          "Risk-based analysis of client and APIs",
          "Network traffic and protocol analysis",
          "Binary and configuration analysis",
          "Business logic vulnerability report",
        ],
      },
      {
        slug: "network-vapt",
        group: "Infrastructure security",
        icon: Network,
        title: "Network Security (VAPT)",
        short: "Find and fortify the weak points in your network, systems, and connected devices.",
        long: "Network Vulnerability Assessment and Penetration Testing (VAPT) is a critical process for network security, carried out by skilled cybersecurity professionals. This thorough evaluation looks for vulnerabilities that malicious actors could exploit. Its purpose is to find and fortify weak areas in your systems, network infrastructure such as switches and routers, and connected devices, protecting them against cyber threats.",
        tags: ["Vulnerability assessment", "Penetration testing", "Switches and routers"],
        deliverables: [
          "Network vulnerability assessment",
          "Penetration testing of systems and devices",
          "Switch and router review",
          "Prioritized remediation plan",
        ],
      },
      {
        slug: "wireless-penetration-testing",
        group: "Infrastructure security",
        icon: Wifi,
        title: "Wireless Penetration Testing",
        short: "Test the security of your Wi-Fi and Bluetooth networks before someone else does.",
        long: "Wireless penetration testing evaluates the security of wireless networks, including Wi-Fi and Bluetooth. We map network access points, identify weaknesses such as weak encryption, poor password policies, and outdated firmware, and attempt to exploit them to assess the impact of a breach. It helps you uncover security flaws, strengthen your network defenses, and meet legal and ethical standards.",
        tags: ["Wi-Fi", "Bluetooth", "Encryption"],
        deliverables: [
          "Access point mapping",
          "Encryption and password policy review",
          "Firmware and configuration checks",
          "Exploitation and impact assessment",
        ],
      },
      {
        slug: "firewall-configuration-review",
        group: "Infrastructure security",
        icon: ShieldCheck,
        title: "Firewall Configuration Review",
        short: "Make sure your firewall rules block what they should and allow only what they must.",
        long: "Firewall rule sets grow over years of changes until nobody is sure which rules are still needed. We review your firewall configuration and rule base against your network design and security policy, find overly permissive, redundant, and outdated rules, and give you a cleaner rule set that is easier to manage and harder to get past.",
        tags: ["Rule base review", "Network policy", "Least privilege"],
        deliverables: [
          "Rule base review",
          "Permissive and unused rule findings",
          "Policy alignment check",
          "Recommended rule set",
        ],
      },
      {
        slug: "system-hardening",
        group: "Infrastructure security",
        icon: Wrench,
        title: "System Hardening",
        short: "Shrink the attack surface of your servers by removing what attackers could use.",
        long: "System hardening is a preventive approach to cyber-attacks. It removes unnecessary software, data, and user accounts to reduce vulnerabilities, protecting your systems from malware and attacks on firmware, databases, and networks. Hardening minimizes a server's attack surface and closes the loopholes attackers exploit. Our security team runs a range of tests, applies best practices, manages inputs and outputs, and detects threats, leaving you with a fortified system.",
        tags: ["Attack surface reduction", "Configuration", "Access control"],
        deliverables: [
          "Hardening baseline",
          "Removal of unused software and accounts",
          "Configuration and access tightening",
          "Verification testing",
        ],
      },
      {
        slug: "security-architecture-review",
        group: "Infrastructure security",
        icon: Compass,
        title: "Security Architecture Review",
        short:
          "Assess security layers across networks, applications, people, and processes to find exploitable gaps.",
        long: "A Security Architecture Review assesses your security layers, covering networks, applications, people, and processes, to find gaps that attackers could exploit. Identifying and mitigating these hidden risks protects your business and supports compliance with regulatory requirements. Using industry best practices, we evaluate your technical and operational security controls and deliver a report with recommendations across every domain, along with the secure network and system architecture your organization needs.",
        tags: ["Architecture review", "Control gaps", "Compliance"],
        deliverables: [
          "Layer-by-layer control assessment",
          "Gap and hidden-risk register",
          "Regulatory exposure summary",
          "Target architecture and roadmap",
        ],
      },
      {
        slug: "cloud-security-aws",
        group: "Cloud security",
        icon: Cloud,
        title: "Cloud Security for AWS",
        short: "Auditing and hardening that make your AWS environment more resilient.",
        long: "Our AWS cloud auditing and hardening services combine in-depth security assessments with rigorous hardening to make your infrastructure more resilient. We run comprehensive audits to find vulnerabilities, then apply industry-standard hardening, including IAM policy improvements, network security enhancements, and encryption best practices, to safeguard your AWS environment.",
        tags: ["AWS", "IAM", "Encryption"],
        deliverables: [
          "AWS security audit",
          "IAM policy improvements",
          "Network security enhancements",
          "Encryption best practices",
        ],
      },
      {
        slug: "cloud-security-azure",
        group: "Cloud security",
        icon: Cloud,
        title: "Cloud Security for Azure",
        short: "In-depth assessments and advanced hardening that protect the integrity of your Azure environment.",
        long: "Our cloud auditing and hardening for Azure delivers in-depth security assessments and rigorous hardening to protect the integrity of your cloud environment. We run detailed audits to find vulnerabilities, then apply advanced hardening practices such as stronger access controls, refined network security, and encryption standards for comprehensive protection of your Azure infrastructure.",
        tags: ["Azure", "Access control", "Encryption"],
        deliverables: [
          "Azure security audit",
          "Access control improvements",
          "Network security refinements",
          "Encryption standards",
        ],
      },
      {
        slug: "cloud-security-gcp",
        group: "Cloud security",
        icon: Cloud,
        title: "Cloud Security for Google Cloud",
        short: "Find the security gaps in your Google Cloud configuration and close them.",
        long: "Our cloud auditing and hardening services for Google Cloud Platform (GCP) identify security gaps and strengthen your configuration. Combining in-depth auditing with industry-standard hardening, we improve your security posture by reducing risk, applying advanced firewall rules, enforcing access controls, and monitoring compliance, protecting the integrity of your cloud environment.",
        tags: ["Google Cloud", "Firewall rules", "Compliance monitoring"],
        deliverables: [
          "GCP security audit",
          "Advanced firewall rules",
          "Access control enforcement",
          "Compliance monitoring",
        ],
      },
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    intro:
      "Custom applications built around how your business actually works. Designed, delivered, and maintained by senior engineers, on cloud or on-premise.",
    image: "/images/practice-software-development.webp",
    imageAlt: "Two developers reviewing work together at a dual-monitor desk",
    services: [
      {
        slug: "custom-software-development",
        icon: Code2,
        title: "Custom Software Development",
        short:
          "Bespoke business applications built to your process, not bent around someone else's product.",
        long: "Off-the-shelf software asks your business to change shape. We do the opposite: we map the process you actually run, design the data model around it, and build the application that fits: web portals, internal operations tools, workflow systems, and customer-facing platforms. Delivered on a modern, maintainable stack with the documentation and handover that keep you free to change vendors later.",
        tags: ["Web applications", "Internal tools", "Workflow systems", "APIs"],
        deliverables: [
          "Requirements and process mapping",
          "Solution architecture and data model",
          "Working software in agreed increments",
          "Source code, documentation, and handover",
        ],
      },
      {
        slug: "web-mobile-applications",
        icon: Smartphone,
        title: "Web & Mobile Applications",
        short:
          "Responsive web apps and native-quality mobile builds on a shared, maintainable codebase.",
        long: "Customer-facing products where the interface is the business: responsive web applications, progressive web apps, and mobile builds for iOS and Android. Built once against a shared API layer so web and mobile stay consistent as the product evolves, rather than drifting into two separate systems.",
        tags: ["Responsive web", "iOS & Android", "PWA", "API-first"],
        deliverables: [
          "UI and interaction design",
          "Web and mobile application build",
          "Shared API and integration layer",
          "App store submission support",
        ],
      },
      {
        slug: "application-support",
        icon: Wrench,
        title: "Application Maintenance & Support",
        short:
          "Ongoing support, enhancement, and modernization for applications already in production.",
        long: "Software is not finished at go-live. We take on existing applications, ours or inherited, and keep them healthy: bug fixes and security patching, incremental enhancement as requirements move, performance work, and staged modernization of legacy code that has become expensive to change.",
        tags: ["Maintenance", "Enhancement", "Legacy modernization"],
        deliverables: [
          "Agreed response and resolution windows",
          "Bug fixing and security patching",
          "Enhancement backlog delivery",
          "Modernization roadmap for legacy code",
        ],
      },
    ],
  },
  {
    slug: "ai-automations",
    title: "AI Automations",
    intro:
      "We put AI to work inside the processes you already run: agents that answer customers, pipelines that read your documents, and automations that clear the back-office queue, with a person in charge of every exception.",
    image: "/images/practice-ai-automations.webp",
    imageAlt: "A glowing network of connected points around a bright central node on a dark display",
    services: [
      {
        slug: "ai-agents-chatbots",
        icon: Bot,
        title: "AI Agents & Chat Bots",
        short:
          "Assistants on your website, WhatsApp, and internal tools that answer from your own information and hand over to a person when they should.",
        long: "A useful assistant knows your products, policies, and customers, and it knows its limits. We build chat bots and AI agents grounded in your own content and connected to the systems they need, such as order status, ticket history, or HR policy. Every conversation is logged, and anything outside the agent's remit reaches a member of your team with the full context attached.",
        tags: ["Website chat", "WhatsApp", "Internal helpdesk", "Human handover"],
        deliverables: [
          "Use-case and conversation design",
          "Knowledge base preparation",
          "Agent build and system connections",
          "Handover rules and conversation logs",
        ],
      },
      {
        slug: "workflow-automation",
        icon: Workflow,
        title: "Workflow & Back-Office Automation",
        short:
          "Approvals, data entry, and reconciliations that run on their own, with people stepping in only where judgement is needed.",
        long: "Many back offices still move information by copying it from one screen to another. We map those repetitive steps and automate them across email, spreadsheets, ERP, and CRM, so routine cases flow straight through. Exceptions land with the right person along with everything needed to decide, and every automated step leaves a record you can audit.",
        tags: ["Approvals", "Data entry", "Reconciliation", "ERP and CRM"],
        deliverables: [
          "Process mapping and automation shortlist",
          "Automated workflows across your systems",
          "Exception queues for your team",
          "Run history and audit trail",
        ],
      },
      {
        slug: "document-intelligence",
        icon: FileSearch,
        title: "Document Intelligence",
        short: "Invoices, contracts, and forms turned into checked, structured data your systems can use.",
        long: "Documents arrive in every format and layout. We build pipelines that read them, pull out the fields that matter, and check the results against your rules and records before anything is posted. Whatever the system is unsure about goes to a reviewer, and those corrections improve how the next batch is handled.",
        tags: ["Invoices", "Contracts", "KYC documents", "Forms"],
        deliverables: [
          "Document types and field definitions",
          "Extraction and validation pipeline",
          "Review screen for uncertain cases",
          "Posting to your business systems",
        ],
      },
      {
        slug: "knowledge-assistants",
        icon: Brain,
        title: "Knowledge Assistants on Your Data",
        short:
          "Private assistants that answer questions from your own documents and data, with the source shown for every answer.",
        long: "Company knowledge tends to sit in shared drives, wikis, and inboxes where nobody can find it in time. We build private assistants that search that material and answer in plain language, pointing to the document behind each answer. They run on infrastructure you control, respect your access rules, and are tested against real questions before your team relies on them.",
        tags: ["Retrieval-augmented generation", "Private deployment", "Access control", "Answer testing"],
        deliverables: [
          "Source selection and preparation",
          "Search and answer pipeline",
          "Access rules and private hosting",
          "Accuracy testing before launch",
        ],
      },
      {
        slug: "ai-readiness",
        icon: Compass,
        title: "AI Readiness & Governance",
        short: "A practical plan for where AI pays off in your business, and the rules for running it safely.",
        long: "Not every process needs AI, and some are better left alone. We review your workflows and data to find where automation will genuinely save time, weigh the effort and risk of each opportunity, and set the policies for data handling, human review, and monitoring that keep AI dependable once it is live.",
        tags: ["Opportunity review", "Data readiness", "Responsible AI", "Monitoring"],
        deliverables: [
          "Prioritised list of AI opportunities",
          "Data readiness review",
          "AI usage and review policies",
          "Pilot plan with success measures",
        ],
      },
    ],
  },
  {
    slug: "devops",
    title: "DevOps",
    intro:
      "We build the delivery machinery behind your software: changes that ship the same tested way every time, cloud environments you can recreate from code, and clear signals when something needs attention.",
    image: "/images/practice-devops.webp",
    imageAlt: "A glowing continuous delivery loop of connected pipeline stages on a dark display",
    services: [
      {
        slug: "ci-cd-pipelines",
        icon: GitBranch,
        title: "CI/CD Pipelines",
        short: "Every change built, tested, and released the same way, so shipping stops depending on one person.",
        long: "When releases rely on a checklist and one particular engineer, they slow down and fail at the worst moment. We set up pipelines in tools such as GitHub Actions, GitLab CI, Jenkins, or Azure DevOps that build, test, and deploy each change automatically, with staged rollouts and a quick way back if a release misbehaves.",
        tags: ["GitHub Actions", "GitLab CI", "Jenkins", "Azure DevOps"],
        deliverables: [
          "Pipeline setup for each application",
          "Automated tests and quality checks",
          "Staged rollouts across environments",
          "One-step rollback",
        ],
      },
      {
        slug: "infrastructure-as-code",
        icon: Cloud,
        title: "Cloud Infrastructure as Code",
        short: "AWS, Azure, and Google Cloud environments written down as code, reviewed, and rebuilt on demand.",
        long: "Servers configured by hand slowly drift apart until nobody is sure how production was built. We describe your networks, servers, and permissions in Terraform and Ansible, keep that code under version control, and use it to create matching development, test, and production environments, with spending visible from day one.",
        tags: ["Terraform", "Ansible", "AWS", "Azure", "Google Cloud"],
        deliverables: [
          "Cloud account and network foundation",
          "Reusable infrastructure modules",
          "Matching development, test, and production",
          "Cloud spend reporting",
        ],
      },
      {
        slug: "containers-kubernetes",
        icon: Container,
        title: "Containers & Kubernetes",
        short: "Applications packaged once and run reliably anywhere, scaling up for busy hours and down for quiet ones.",
        long: "Containers close the gap between how software behaves on a developer's laptop and how it behaves in production. We package your applications with Docker, run them on managed Kubernetes such as EKS, AKS, or GKE, and handle releases declaratively with Helm and GitOps, so capacity follows real demand instead of guesswork.",
        tags: ["Docker", "Kubernetes", "Helm", "GitOps"],
        deliverables: [
          "Application containerization",
          "Managed Kubernetes setup",
          "Helm charts and GitOps workflows",
          "Autoscaling and resource tuning",
        ],
      },
      {
        slug: "monitoring-reliability",
        icon: Activity,
        title: "Monitoring & Reliability",
        short: "Dashboards and alerts that point to the real problem, with a clear plan for who responds.",
        long: "Alerts that fire constantly get ignored, and then the one that matters is missed. We instrument your applications and infrastructure with tools such as Prometheus, Grafana, and the ELK stack, agree reliability targets based on what your users actually experience, and write the step-by-step runbooks your team follows when an alert fires.",
        tags: ["Prometheus", "Grafana", "ELK", "Reliability targets"],
        deliverables: [
          "Metrics, logs, and traces",
          "Focused dashboards and alerts",
          "Agreed reliability targets",
          "Incident runbooks and on-call setup",
        ],
      },
      {
        slug: "devsecops",
        icon: ShieldCheck,
        title: "DevSecOps",
        short: "Security checks that run with every change, not once a year before an audit.",
        long: "A vulnerability found after release costs far more than one caught in the pipeline. We add automated scanning of your code, open-source dependencies, and container images to every build, move passwords and keys out of the codebase into a managed vault, and add policy checks that stop risky configuration before it reaches production.",
        tags: ["Code scanning", "Dependency checks", "Secrets vault", "Policy checks"],
        deliverables: [
          "Code and dependency scanning",
          "Container image scanning",
          "Secrets moved to a managed vault",
          "Configuration policy checks",
        ],
      },
    ],
  },
  {
    slug: "it-workforce",
    title: "IT Workforce Solutions",
    intro:
      "IT workforce solutions vary to meet specific needs, from temporary project support to long-term hires. We manage the full cycle, from recruitment to placement, so skilled candidates are matched to your needs effectively.",
    image: "/images/practice-it-workforce.webp",
    imageAlt: "A small team collaborating around a low table in a bright breakout space",
    outcomes: {
      label: "Benefits",
      heading: "Why companies build their teams with IntaGrit.",
      intro:
        "We offer tailored HR packages, including recruitment, talent management, training, payroll administration, and performance assessments, designed to keep your business running smoothly and efficiently.",
      items: [
        {
          title: "Expertise",
          body: "Our insight into market trends and regulations helps you put best practices in place.",
        },
        {
          title: "Risk mitigation",
          body: "Work with potential hires for a set period first, reducing the risk of a bad hiring decision.",
        },
        {
          title: "Resources",
          body: "Access a broad database of candidates to find the right fit for your needs.",
        },
        {
          title: "Flexibility",
          body: "Adjust workforce levels as needed, with support during peak times and no long-term commitment.",
        },
        {
          title: "Cost efficiency",
          body: "Focus on your core capabilities and add more value, strengthening your competitive advantage.",
        },
      ],
    },
    why: "At IntaGrit Technology, we bring deep expertise across SAP, cybersecurity, and IT workforce solutions, helping businesses grow securely and efficiently. Our solutions are crafted to meet your needs with reliability and precision.",
    whyCta: "Contact us",
    services: [
      {
        slug: "it-staffing",
        icon: Users2,
        title: "IT Staffing & Talent Placement",
        short:
          "Access a broad candidate database for SAP, cloud, cybersecurity, and integration roles.",
        long: "We manage the full hiring cycle from recruitment to placement, drawing on a wide candidate database to match specialists in SAP, cloud technologies, cybersecurity, and integration, with contract-to-hire options that let you test a fit before committing.",
        tags: ["Contract", "Contract-to-hire", "Permanent"],
        deliverables: [
          "Role scoping and market benchmarking",
          "Screened candidate shortlist",
          "Technical assessment",
          "Placement and onboarding support",
        ],
      },
      {
        slug: "managed-teams",
        icon: Globe,
        title: "Onshore & Offshore Teams",
        short:
          "Scale workforce levels up or down without long-term commitment, in the delivery model you need.",
        long: "Flexible delivery across remote, on-site, and hybrid models, so you have cover during peak demand without carrying it all year. Teams scale with the roadmap and work within your own processes.",
        tags: ["Remote", "On-site", "Hybrid"],
        deliverables: [
          "Delivery model recommendation",
          "Team ramp-up and ramp-down plan",
          "Embedded working agreements",
          "Capacity reviews",
        ],
      },
      {
        slug: "hr-managed-services",
        icon: UserCheck,
        title: "HR & Payroll Administration",
        short:
          "Tailored HR packages covering recruitment, talent management, and payroll administration.",
        long: "We take on the administrative load, including recruitment, talent management, payroll administration, and compliance, applying our knowledge of the market and regulations so best practice is the default.",
        tags: ["Payroll", "Talent management", "Compliance"],
        deliverables: [
          "HR package tailored to headcount",
          "Payroll administration",
          "Regulatory compliance handling",
          "Talent management process",
        ],
      },
      {
        slug: "training-performance",
        icon: Rocket,
        title: "Training & Performance Assessment",
        short:
          "Keep skills current and measure them, so capability grows with the technology.",
        long: "Structured training and performance assessment that keeps teams current across SAP, cloud, and security, with reviews that measure capability against the actual work.",
        tags: ["Upskilling", "Certification", "Performance reviews"],
        deliverables: [
          "Skills gap assessment",
          "Training plan and delivery",
          "Certification pathways",
          "Performance assessment cycle",
        ],
      },
    ],
  },
];

export const ALL_SERVICES: Service[] = PILLARS.flatMap((p) => p.services);

export function getPillar(slug: string): Pillar | undefined {
  return PILLARS.find((p) => p.slug === slug);
}

/** Previous/next practice, for the footer nav on a practice page. */
export function pillarNeighbours(slug: string): { prev: Pillar; next: Pillar } {
  const i = PILLARS.findIndex((p) => p.slug === slug);
  return {
    prev: PILLARS[(i - 1 + PILLARS.length) % PILLARS.length],
    next: PILLARS[(i + 1) % PILLARS.length],
  };
}
