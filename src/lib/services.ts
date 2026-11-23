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
  LineChart,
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
};

export type Pillar = {
  slug: string;
  title: string;
  intro: string;
  /** Chapter banner on /services. Sources are 4:3; the band center-crops. */
  image: string;
  imageAlt: string;
  services: Service[];
  /** What the practice changes for a client, shown as a band after the services. */
  outcomes?: { intro: string; items: { title: string; body: string }[] };
  /** "Why IntaGrit" copy for this practice. */
  why?: string;
};

export const PILLARS: Pillar[] = [
  {
    slug: "sap-btp",
    title: "SAP Business Technology Platform",
    intro:
      "Unlock the full potential of your SAP landscape — extend and personalize SAP applications, connect disparate systems, and put data, analytics, AI, and automation in one environment.",
    image: "/images/practice-sap-btp.webp",
    imageAlt: "An enterprise operations room, engineers facing a wall of SAP dashboards",
    services: [
      {
        slug: "btp-app-development",
        icon: Code2,
        title: "Application Development & Automation",
        short:
          "Extend SAP with no-code and code-first tools — SAP Build, SAP Build Code, and the ABAP environment.",
        long: "We build and extend SAP applications using SAP Build solutions for citizen developers and SAP Build Code with Joule for AI-assisted development, alongside the ABAP environment for core extensions. Innovations embed directly into your SAP applications instead of living beside them.",
        tags: ["SAP Build", "SAP Build Code", "ABAP environment"],
        deliverables: [
          "SAP Build low-code applications",
          "AI-assisted development with SAP Build Code",
          "ABAP cloud extensions",
          "Side-by-side extensibility patterns",
        ],
      },
      {
        slug: "btp-data-analytics",
        icon: Database,
        title: "Data & Analytics",
        short:
          "Datasphere, HANA Cloud, SAP Analytics Cloud, and Master Data Governance as one modern data layer.",
        long: "We modernize your data and analytics estate on SAP BTP — SAP Datasphere for a business data fabric, SAP HANA Cloud for the engine, SAP Analytics Cloud for reporting, and SAP Master Data Governance so the numbers agree across systems.",
        tags: ["SAP Datasphere", "SAP HANA Cloud", "SAP Analytics Cloud", "SAP MDG"],
        deliverables: [
          "Datasphere business data fabric",
          "HANA Cloud modelling and tuning",
          "SAC dashboards and stories",
          "Master data governance rules",
        ],
      },
      {
        slug: "btp-planning-analysis",
        icon: LineChart,
        title: "Extended Planning & Analysis",
        short:
          "Connect financial and operational planning so forecasts move when the business does.",
        long: "Extended planning and analysis on SAP BTP links finance, supply chain, and workforce planning to live operational data — so a change in one plan reflects across the others instead of sitting in a disconnected spreadsheet cycle.",
        tags: ["xP&A", "Financial planning", "Operational planning"],
        deliverables: [
          "Connected planning models",
          "Driver-based forecasting",
          "Scenario and variance analysis",
          "Planning cycle automation",
        ],
      },
      {
        slug: "btp-ai",
        icon: Brain,
        title: "Artificial Intelligence on SAP BTP",
        short:
          "Relevant, reliable, ethical AI embedded into SAP applications for predictive management.",
        long: "We integrate AI into your SAP applications where it changes a decision, not where it makes a demo — predictive management, AI-driven code generation, and intelligent user interactions built on business data that already carries the right context.",
        tags: ["Embedded AI", "Predictive management", "Joule"],
        deliverables: [
          "AI use-case assessment and scoping",
          "Embedded AI in SAP applications",
          "Predictive models on business data",
          "Responsible-AI guardrails",
        ],
      },
      {
        slug: "btp-enterprise-automation",
        icon: Workflow,
        title: "Enterprise Automation",
        short:
          "Unify applications, surface process bottlenecks, and automate operations across the enterprise.",
        long: "We map how work actually flows across your systems, find where it stalls, and automate end to end — connecting applications and eliminating the manual handoffs that quietly set the pace of the whole process.",
        tags: ["Process mining", "Workflow automation", "RPA"],
        deliverables: [
          "Process discovery and bottleneck map",
          "Automated cross-system workflows",
          "Exception handling and alerting",
          "Before/after throughput measurement",
        ],
      },
    ],
  },
  {
    slug: "sap-analytics-cloud",
    title: "SAP Analytics Cloud (SAC)",
    intro:
      "Our SAP Analytics Cloud (SAC) practice helps organizations transform data into actionable insights and intelligent planning capabilities. We enable business leaders to move beyond traditional reporting and make faster, data-driven decisions with confidence.",
    image: "/images/practice-sap-analytics-cloud.webp",
    imageAlt: "Illuminated bar charts and a rising trend line on a dark analytics display",
    outcomes: {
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
    slug: "cyber-security",
    title: "Cyber Security",
    intro:
      "Risk-based security across applications, infrastructure, and cloud — vulnerability assessment, penetration testing, hardening, and continuous monitoring by certified testers.",
    image: "/images/practice-cyber-security.webp",
    imageAlt: "A security analyst monitoring threat dashboards in a darkened operations centre",
    services: [
      {
        slug: "penetration-testing",
        icon: ScanSearch,
        title: "Penetration Testing",
        short:
          "Simulated attacks against web, API, mobile, and thick-client applications in a controlled environment.",
        long: "Certified testers simulate real-world attacks to find exploitable flaws before an attacker does — web application testing, API security assessment, iOS and Android mobile testing, and thick-client review, each following established methodology rather than a scanner run.",
        tags: ["Web apps", "API", "iOS & Android", "Thick client"],
        deliverables: [
          "Risk-rated vulnerability findings",
          "Reproduction steps and evidence",
          "Prioritized remediation guidance",
          "Retest after fixes",
        ],
      },
      {
        slug: "ai-ml-security",
        icon: Brain,
        title: "AI / ML & LLM Security",
        short:
          "Assess AI and ML systems for adversarial attacks, data poisoning, model theft, and privacy exposure.",
        long: "AI and ML systems defend businesses and are themselves attackable. We test for adversarial inputs, data poisoning, model inversion and stealing, biased training data, and model decay — the failure modes that produce wrong predictions, leaked data, or replicated proprietary models.",
        tags: ["Adversarial testing", "Data poisoning", "Model inversion", "LLM"],
        deliverables: [
          "AI/ML threat model",
          "Adversarial and prompt-injection testing",
          "Training-data and privacy review",
          "Model-decay monitoring plan",
        ],
      },
      {
        slug: "infrastructure-security",
        icon: Server,
        title: "Infrastructure Security",
        short:
          "Network and wireless VAPT, firewall configuration review, system hardening, and red team exercises.",
        long: "Network Vulnerability Assessment and Penetration Testing across systems, switches, routers, and connected devices, plus wireless testing for Wi-Fi and Bluetooth. System hardening removes unnecessary software, data, and accounts to shrink the attack surface; red team exercises test whether detection actually works.",
        tags: ["Network VAPT", "Wireless", "Firewall review", "Red team"],
        deliverables: [
          "Network and wireless VAPT report",
          "Firewall configuration review",
          "System hardening baseline",
          "Red team exercise and debrief",
        ],
      },
      {
        slug: "security-architecture-review",
        icon: Compass,
        title: "Security Architecture Review",
        short:
          "Assess security layers across networks, applications, people, and process to find exploitable gaps.",
        long: "A Security Architecture Review evaluates your technical and operational controls as a system rather than a checklist — covering networks, applications, people, and process — and reports where hidden risk sits, what regulation it puts at stake, and the secure architecture to move toward.",
        tags: ["Architecture review", "Control gaps", "Compliance"],
        deliverables: [
          "Layer-by-layer control assessment",
          "Gap and hidden-risk register",
          "Regulatory exposure summary",
          "Target architecture and roadmap",
        ],
      },
      {
        slug: "cloud-security",
        icon: Cloud,
        title: "Cloud Security",
        short:
          "Auditing and hardening for AWS, Azure, and GCP — identity, network, encryption, and compliance.",
        long: "End-to-end cloud protection from identity and access management through to the whole infrastructure. We audit for misconfiguration and then harden: IAM policy tightening, network security improvements, firewall rules, encryption standards, and continuous compliance monitoring.",
        tags: ["AWS", "Azure", "GCP", "IAM"],
        deliverables: [
          "Cloud configuration audit",
          "IAM policy hardening",
          "Network and encryption baseline",
          "Compliance monitoring setup",
        ],
      },
    ],
  },
  {
    slug: "integration",
    title: "Integration",
    intro:
      "Connect cloud and on-premises systems into one operating picture — eliminating silos and automating the workflows that cross application boundaries.",
    image: "/images/practice-integration.webp",
    imageAlt: "Fibre-optic patch cables routed in parallel runs across a data-hall panel",
    services: [
      {
        slug: "sap-integration-suite",
        icon: Combine,
        title: "SAP Integration Suite",
        short:
          "End-to-end process integration across cloud-based and on-premises SAP and non-SAP applications.",
        long: "We design and run integration on SAP Integration Suite — connecting SAP S/4HANA and surrounding applications with API management, event-driven flows, and monitoring, so data moves securely and the failure cases are visible rather than silent.",
        tags: ["Cloud Integration", "API Management", "Event Mesh"],
        deliverables: [
          "Integration architecture and landscape map",
          "Cloud Integration flows",
          "API management and policies",
          "Monitoring and error handling",
        ],
      },
      {
        slug: "mulesoft",
        icon: Plug,
        title: "MuleSoft",
        short:
          "API management, B2B integration, acceleration frameworks, and Mule 3.x to 4.x migration.",
        long: "Full-spectrum MuleSoft services shaped around your architecture: acceleration frameworks and automation that shorten time-to-market, tested migration methodology with system mapping and API restructuring, end-to-end implementation from setup to go-live, and Mule 3.x to 4.x upgrades that exploit improved data streaming and API management.",
        tags: ["API management", "B2B integration", "Mule 3.x → 4.x"],
        deliverables: [
          "MuleSoft acceleration framework",
          "Migration to Mule with system mapping",
          "Implementation through go-live",
          "Mule 3.x to 4.x upgrade",
        ],
      },
      {
        slug: "dell-boomi",
        icon: Link2,
        title: "Dell Boomi",
        short:
          "Boomi platform integration backed by data management, cloud infrastructure, and API development.",
        long: "We integrate complex modules on the Boomi platform without breaking day-to-day operations, combining data management, cloud infrastructure, and API development so connections between systems stay reliable as both ends change.",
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
        icon: Repeat,
        title: "Jitterbit",
        short:
          "Low-code integration across on-premises, legacy, and cloud applications using Harmony.",
        long: "Jitterbit's low-code platform connects on-premises, legacy, and cloud systems, with Harmony's pre-built use-case integrations keeping data flowing between ERP, ITSM, and HCM platforms and destinations like Salesforce and Coupa. We build the custom transformations that make real-time exchange work across them.",
        tags: ["Harmony", "Legacy systems", "Real-time exchange"],
        deliverables: [
          "Jitterbit Harmony setup",
          "Pre-built and custom integrations",
          "Advanced data transformation",
          "Real-time exchange monitoring",
        ],
      },
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    intro:
      "Custom applications built around how your business actually works — designed, delivered, and maintained by senior engineers, on cloud or on-premise.",
    image: "/images/practice-software-development.webp",
    imageAlt: "Two developers reviewing work together at a dual-monitor desk",
    services: [
      {
        slug: "custom-software-development",
        icon: Code2,
        title: "Custom Software Development",
        short:
          "Bespoke business applications built to your process, not bent around someone else's product.",
        long: "Off-the-shelf software asks your business to change shape. We do the opposite: we map the process you actually run, design the data model around it, and build the application that fits — web portals, internal operations tools, workflow systems, and customer-facing platforms. Delivered on a modern, maintainable stack with the documentation and handover that keep you free to change vendors later.",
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
        long: "Customer-facing products where the interface is the business — responsive web applications, progressive web apps, and mobile builds for iOS and Android. Built once against a shared API layer so web and mobile stay consistent as the product evolves, rather than drifting into two separate systems.",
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
        long: "Software is not finished at go-live. We take on existing applications — ours or inherited — and keep them healthy: bug fixes and security patching, incremental enhancement as requirements move, performance work, and staged modernization of legacy code that has become expensive to change.",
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
    slug: "sap-ariba",
    title: "SAP Ariba Solutions",
    intro:
      "Optimize procurement, sourcing, and supplier management on SAP Ariba's cloud platform — with the integration work that makes collaboration across the supply chain actually flow.",
    image: "/images/practice-sap-ariba.webp",
    imageAlt: "A distribution warehouse aisle seen from a mezzanine, forklift mid-aisle",
    services: [
      {
        slug: "procurement-sourcing",
        icon: ShoppingCart,
        title: "Procurement & Sourcing Optimization",
        short:
          "Automate procurement workflows, discover new suppliers, and manage spend for measurable savings.",
        long: "We automate the procurement cycle end to end on SAP Ariba — requisition through approval and purchase order — while opening sourcing events to a wider supplier pool and making spend visible enough to act on.",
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
          "Strengthen supplier relationships, track performance, and reduce exposure with structured controls.",
        long: "Supplier lifecycle management on SAP Ariba — qualification, onboarding, segmentation, and performance tracking — with risk controls that surface concentration and compliance exposure before it interrupts supply.",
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
          "Coordinate buyers and suppliers with real-time order processing and inventory visibility.",
        long: "We connect buyers and suppliers on a shared view — streamlining order processing, confirming inventory availability, and replacing the email-and-spreadsheet loop with real-time communication that both sides can act on.",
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
          "Automate payment processing, billing, and financial reporting to manage cash flow with confidence.",
        long: "SAP Ariba's financial tools applied to the working-capital problem — automated invoicing and payment processing, billing accuracy, and reporting that makes cash position a fact rather than a monthly reconstruction.",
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
          "Connect to a global network of buyers and suppliers to expand reach and transact seamlessly.",
        long: "We connect your systems into the Ariba Network so transactions run through one channel — expanding market reach on both sides while keeping documents, catalogues, and confirmations synchronized with your core ERP.",
        tags: ["Ariba Network", "Catalogues", "ERP sync"],
        deliverables: [
          "Ariba Network enablement",
          "Supplier onboarding to network",
          "Catalogue management",
          "ERP transaction sync",
        ],
      },
    ],
  },
  {
    slug: "it-workforce",
    title: "IT Workforce Solutions",
    intro:
      "Skilled professionals matched to your needs — onshore, nearshore, or offshore — from temporary project support to long-term hires, with the full cycle managed from recruitment to placement.",
    image: "/images/practice-it-workforce.webp",
    imageAlt: "A small team collaborating around a low table in a bright breakout space",
    services: [
      {
        slug: "it-staffing",
        icon: Users2,
        title: "IT Staffing & Talent Placement",
        short:
          "Access a broad candidate database for SAP, cloud, cybersecurity, and integration roles.",
        long: "We manage the full hiring cycle from recruitment to placement, drawing on a wide candidate database to match specialists in SAP, cloud technologies, cybersecurity, and integration — with contract-to-hire options that let you test a fit before committing.",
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
        title: "Onshore, Nearshore & Offshore Teams",
        short:
          "Scale workforce levels up or down without long-term commitment, in the delivery model you need.",
        long: "Flexible delivery across remote, on-site, and hybrid models so you have cover during peak demand without carrying it year-round — teams that scale with the roadmap and stay accountable to your rituals rather than a separate process.",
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
        long: "We take on the administrative load — recruitment, talent management, payroll administration, and compliance — applying market and regulatory insight so best practice is the default rather than something you have to research first.",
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
        long: "Structured training and performance assessment that keeps teams current across SAP, cloud, and security practice — with reviews that measure capability against the work rather than against a generic competency grid.",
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
