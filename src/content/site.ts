// Every piece of copy on the site lives here. Edit this file, not the components.

// WhatsApp number: digits only, with country code and no plus sign. While empty, call links go to the contact page.
const whatsapp: string = "";

export const site = {
  name: "Qovixly AI",
  shortName: "Qovixly",
  tagline: "SaaS Product Engineering Partner",
  description:
    "Qovixly AI helps early-stage B2B SaaS teams ship features, integrations and AI, through fixed-scope sprints with weekly updates.",
  // TODO: add the WhatsApp number above before launch.
  url: "https://www.qovixlyai.com",
  email: "hello@qovixlyai.com",
  bookingUrl: whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hi Qovixly AI, I'd like to book a free 30-minute discovery call.")}`
    : "/contact",
  linkedin: "https://www.linkedin.com/company/qovixly",
  github: "https://github.com/qovixly",
  location: "Pakistan · Remote-first",
  timezone: "PKT (UTC+5), overlapping EU hours and US mornings",
  responseTime: "within one business day",
  availability: "Booking sprints for Q1 2027",
  // Shows starting prices on the Services page. Set to false to show how each service is billed instead.
  showPrices: true,
} as const;

export const home = {
  heroLine: ["Product engineering partner", "for growing B2B SaaS."],
  heroSub:
    "We help SaaS founders ship features, connect tools and improve reliability, without building a large in-house team.",
  statement:
    "Qovixly AI builds, improves and scales B2B SaaS products. New features, integrations, AI and the everyday engineering behind them.",
  intro: {
    statement: "A product engineering studio for B2B SaaS. We build, fix and scale your product, so you can focus on customers.",
    facts: [
      {
        icon: "engineer",
        title: "Senior, hands-on engineering",
        text: "You work directly with the engineers building your product. No account managers in between.",
      },
      {
        icon: "saas",
        title: "B2B SaaS specialists",
        text: "We only build SaaS, so billing, roles, onboarding and integrations are familiar ground.",
      },
      {
        icon: "scope",
        title: "Fixed scope, fixed price",
        text: "Every project starts with a written scope, clear milestones and a price agreed upfront.",
      },
      {
        icon: "updates",
        title: "Transparent by default",
        text: "Weekly written updates, demos on staging and replies within one business day.",
      },
    ] as { icon: "engineer" | "saas" | "scope" | "updates"; title: string; text: string }[],
  },
  capabilities: [
    {
      name: "Product engineering",
      text: "New modules, dashboards, APIs and the UX polish your customers notice.",
      tags: ["React", "Next.js", "TypeScript", "Node.js", "PHP", "Laravel", "Python", "MySQL", "PostgreSQL", "Supabase", "AI features"],
      preview: "product",
    },
    {
      name: "Integrations",
      text: "Payments, CRMs, webhooks and the third-party tools your customers already use.",
      tags: ["Stripe", "HubSpot", "REST & GraphQL", "Webhooks"],
      preview: "integrations",
    },
    {
      name: "AI & agents",
      text: "LLM features, RAG search and AI agents, shipped with guardrails, evals and cost caps.",
      tags: ["LLM APIs", "RAG", "AI agents", "Evals"],
      preview: "ai",
    },
    {
      name: "Reliability",
      text: "Bug fixes, performance work, tests, monitoring and calm, repeatable releases.",
      tags: ["Testing", "CI/CD", "Monitoring", "Performance"],
      preview: "reliability",
    },
  ] as { name: string; text: string; tags: string[]; preview: "product" | "integrations" | "ai" | "reliability" }[],
  closing: "Clear scope. Weekly updates. Code you own. The engineering partner growing SaaS teams rely on.",
};

// Studio profile card. Flip a location's status to "active" once the company is registered there.
export const studio = {
  type: "Product engineering studio",
  locations: [
    { name: "Pakistan", role: "Delivery hub", tz: "Asia/Karachi", status: "active" },
    { name: "Germany", role: "EU entity", tz: "Europe/Berlin", status: "planned" },
    { name: "Los Angeles", role: "US entity", tz: "America/Los_Angeles", status: "planned" },
  ] as { name: string; role: string; tz: string; status: "active" | "planned" }[],
  details: [
    { k: "Focus", v: "B2B SaaS products" },
    { k: "Engagements", v: "Fixed-scope & monthly" },
    { k: "Working hours", v: "Overlap with EU & US" },
    { k: "Response time", v: "Within 1 business day" },
  ],
};

// Tools shown in the stack bento. Keep this to what you actually use.
export const stackGroups: { name: string; text: string; items: { label: string; icon: string }[] }[] = [
  {
    name: "Frontend",
    text: "Fast, accessible interfaces your customers enjoy using.",
    items: [
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "nextjs" },
      { label: "TypeScript", icon: "typescript" },
      { label: "Tailwind", icon: "tailwind" },
    ],
  },
  {
    name: "Backend",
    text: "Secure, well-tested APIs that scale with your customers.",
    items: [
      { label: "Node.js", icon: "node" },
      { label: "Python", icon: "python" },
      { label: "PHP", icon: "php" },
      { label: "Laravel", icon: "laravel" },
      { label: "GraphQL", icon: "graphql" },
    ],
  },
  {
    name: "Databases",
    text: "Data models designed for speed, integrity and growth.",
    items: [
      { label: "PostgreSQL", icon: "postgres" },
      { label: "MySQL", icon: "mysql" },
      { label: "MongoDB", icon: "mongodb" },
      { label: "Supabase", icon: "supabase" },
    ],
  },
  {
    name: "Cloud & DevOps",
    text: "Automated pipelines, previews and calm production releases.",
    items: [
      { label: "Vercel", icon: "vercel" },
      { label: "AWS", icon: "cloud" },
      { label: "Docker", icon: "docker" },
      { label: "GitHub Actions", icon: "githubactions" },
    ],
  },
  {
    name: "Integrations",
    text: "Payments, CRM and automation your customers rely on.",
    items: [
      { label: "Stripe", icon: "stripe" },
      { label: "HubSpot", icon: "hubspot" },
      { label: "Zapier", icon: "zapier" },
      { label: "Webhooks", icon: "webhook" },
    ],
  },
];

// Multi-agent showcase. Example agents we build into SaaS products.
export const aiShowcase = {
  title: "Multi-agent systems, built into your product.",
  text: "Specialised agents that share context, call your APIs and hand off to a human when it matters.",
  orchestrator: { name: "Orchestrator", task: "Routes tasks · shares context" },
  agents: [
    { icon: "support", name: "Support agent", task: "Answers tickets from your docs" },
    { icon: "sales", name: "Sales agent", task: "Qualifies leads in your CRM" },
    { icon: "onboarding", name: "Onboarding agent", task: "Guides users to first value" },
    { icon: "billing", name: "Billing agent", task: "Handles plans and invoices" },
    { icon: "ops", name: "Ops agent", task: "Runs reports and data checks" },
    { icon: "qa", name: "QA agent", task: "Reviews PRs and writes tests" },
  ],
  tools: [
    { label: "Claude", icon: "claude" },
    { label: "LLM APIs", icon: "llm" },
    { label: "LangChain", icon: "langchain" },
    { label: "RAG & vectors", icon: "vector" },
    { label: "Tool calling", icon: "agent" },
    { label: "Evals & guardrails", icon: "shield" },
  ],
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
] as const;

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "AI Agents",
  "LLM APIs",
  "Stripe",
  "REST & GraphQL",
  "AWS",
  "Vercel",
] as const;

export type Service = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  includes: string[];
  duration: string;
  bestFor: string;
  pricing: string;
  priceFrom: string;
  // Pricing section only: what the client receives, and what moves the quote.
  deliverables: string[];
  priceDependsOn: string;
  icon: "audit" | "sprint" | "integration" | "partner";
};

export const services: Service[] = [
  {
    slug: "technical-audit",
    index: "01",
    name: "Technical Audit",
    tagline: "Know exactly what to fix first.",
    summary: "A focused review of your code, architecture and product, ending in a clear, prioritised plan.",
    includes: ["Code & architecture review", "Performance & security checks", "Prioritised fix list with estimates"],
    duration: "3–5 days",
    bestFor: "Before committing to bigger work",
    pricing: "Fixed price",
    priceFrom: "$150",
    deliverables: ["One agreed area reviewed", "Written findings", "Fix list ranked by priority", "Estimate for each fix"],
    priceDependsOn: "Codebase size and the areas reviewed",
    icon: "audit",
  },
  {
    slug: "product-improvement-sprint",
    index: "02",
    name: "Product Improvement Sprint",
    tagline: "Clear the backlog holding you back.",
    summary: "A fixed-scope sprint that ships an agreed list of fixes and improvements, with demos along the way.",
    includes: ["Bug fixes & UX polish", "Small-to-medium features", "Refactors & cleanup", "Weekly demos on staging"],
    duration: "1–3 weeks",
    bestFor: "Teams with a growing backlog",
    pricing: "Fixed price after backlog review",
    priceFrom: "$500",
    deliverables: ["Agreed list of fixes and features", "Weekly demos on staging", "QA before each release", "Release notes and handover"],
    priceDependsOn: "Number and size of backlog items",
    icon: "sprint",
  },
  {
    slug: "feature-and-integration-development",
    index: "03",
    name: "Feature & Integration Development",
    tagline: "New features, integrations and AI, built to last.",
    summary: "Milestone-based builds for the features and integrations your customers are asking for.",
    includes: ["Dashboards, APIs & new modules", "Stripe, CRM & third-party integrations", "AI features & workflow automation"],
    duration: "2–8 weeks",
    bestFor: "A defined feature or integration",
    pricing: "Priced per milestone",
    priceFrom: "$1,000",
    deliverables: ["Scope split into milestones", "Price agreed per milestone", "Demo and approval at each stage", "Docs and handover"],
    priceDependsOn: "Complexity, integrations and risk",
    icon: "integration",
  },
  {
    slug: "ongoing-engineering-partner",
    index: "04",
    name: "Ongoing Engineering Partner",
    tagline: "A dependable team, without hiring one.",
    summary: "Monthly engineering capacity from a team that already knows your product.",
    includes: ["Agreed monthly capacity", "Maintenance & bug fixes", "Code reviews & planning", "Release support"],
    duration: "Monthly",
    bestFor: "Ongoing roadmap work",
    pricing: "Monthly retainer",
    priceFrom: "$800/mo",
    deliverables: ["Agreed monthly capacity", "Agreed response window", "Planning and code reviews", "Fixes and release support"],
    priceDependsOn: "Monthly capacity and response window",
    icon: "partner",
  },
];

export const steps = [
  { title: "Talk", body: "A free 30-minute call about your product, problem and deadline." },
  { title: "Scope", body: "A written scope with deliverables, milestones and a fixed price." },
  { title: "Ship", body: "We build in sprints, with weekly updates and demos on staging." },
  { title: "Support", body: "Clean handover and docs, plus ongoing help if you need it." },
] as const;

export const reasons = [
  { title: "Fixed scope, fixed price", body: "You know what you get and what it costs before we start." },
  { title: "Weekly written updates", body: "Done, in progress, next and risks. No chasing." },
  { title: "You own everything", body: "Code, IP and access stay yours, in writing." },
  { title: "Honest about limits", body: "If something isn't a fit, we tell you upfront." },
] as const;

export const terms = {
  payment: {
    label: "Payment",
    title: "Pay in three parts, as work lands.",
    split: [
      { share: 30, when: "To start" },
      { share: 40, when: "At a milestone" },
      { share: 30, when: "Before handover" },
    ],
    note: "Retainers are billed monthly instead.",
  },
  ownership: {
    label: "Ownership",
    title: "What we build belongs to you.",
    items: ["You own the code", "You own the IP", "You control access"],
    note: "Our access is removed when the work ends.",
  },
  agreement: {
    label: "Agreement",
    title: "Signed before work starts.",
    items: ["Written scope", "Clear exclusions", "Change-request process"],
    note: "New requests are agreed before we build.",
  },
} as const;

// Detail under the price cards. The payment examples are worked out from terms.payment and each priceFrom.
export const priceBreakdown = [
  {
    kind: "included",
    title: "Included in every build",
    items: ["Written scope and milestones", "Code review and QA", "Weekly updates and staging demos", "Release notes and handover docs"],
  },
  {
    kind: "factors",
    title: "What changes the price",
    items: ["Number of features and screens", "Third-party integrations", "State of the existing code", "Data migration and release risk"],
  },
  {
    kind: "separate",
    title: "Not part of the price",
    items: ["Hosting and cloud bills", "AI model and API usage fees", "Paid tools and licences", "New requests outside the agreed scope"],
  },
] as const;

export const processStages = [
  { n: "01", title: "Onboarding", activity: "Agreement, access, contacts and communication rules.", output: "Kickoff notes & access checklist" },
  { n: "02", title: "Discovery", activity: "Requirements, current architecture, dependencies and risks.", output: "Technical notes & prioritised scope" },
  { n: "03", title: "Planning", activity: "Tasks, estimates and milestones.", output: "Approved delivery plan" },
  { n: "04", title: "Development", activity: "Branches, code review and small, incremental commits.", output: "Reviewed pull requests" },
  { n: "05", title: "QA", activity: "Functional, edge-case, regression and responsive checks.", output: "QA checklist" },
  { n: "06", title: "Demo & release", activity: "Staging demo, approval, backup and a rollback plan.", output: "Release notes" },
  { n: "07", title: "Handover", activity: "Docs, credentials transfer and known issues.", output: "Handover document" },
  { n: "08", title: "Support", activity: "Agreed fixes, monitoring and next-sprint planning.", output: "Support log & next plan" },
] as const;

export const notList = [
  "A promise to grow your revenue. We sell engineering, not outcomes we can't control.",
  "A marketing agency.",
  "An everything-for-everyone shop.",
  "An AI-only agency. AI is one capability, not the whole pitch.",
] as const;

// `short` always shows under the question; `a` continues from it when opened.
export const faqs = [
  {
    q: "Who do you work with?",
    short: "Early-stage B2B SaaS teams with a live product.",
    a: "You have real users and need more engineering capacity, or a specific feature built.",
  },
  {
    q: "How do we get started?",
    short: "With a free 30-minute call.",
    a: "If it's a fit, we start with a technical audit or a small, fixed-scope sprint, so you can see how we work before committing to more.",
  },
  {
    q: "How does pricing work?",
    short: "Fixed price per milestone, or a monthly retainer.",
    a: "When the scope is clear, each milestone has a fixed price. When it isn't, we begin with a short paid discovery. Retainers are billed monthly with agreed capacity.",
  },
  {
    q: "Who owns the code?",
    short: "You do.",
    a: "IP, confidentiality and access are agreed in writing before work starts.",
  },
  {
    q: "What time zone are you in?",
    short: "Pakistan (UTC+5).",
    a: "That overlaps with EU working hours and US mornings. Response times are agreed upfront.",
  },
  {
    q: "Do you take idea-stage projects or full rebuilds?",
    short: "Not as a first step.",
    a: "We improve and extend products that already exist, and only recommend a rebuild after a proper audit.",
  },
] as const;

export const weeklyUpdate = {
  week: "Week 2 of 3",
  sprint: "Sprint 04 · Billing & onboarding",
  completed: ["Stripe customer portal live on staging", "Fixed duplicate invoice emails", "Onboarding checklist UI"],
  inProgress: ["Usage-based pricing webhook", "Empty states for reports"],
  next: ["Seat-based upgrade flow", "Regression pass on checkout"],
  risk: "Waiting on production Stripe keys to schedule release.",
  decision: "Approve copy for upgrade modal by Thu",
};

// Illustrative scenarios, clearly labelled on the site. Replace with authorised case studies as you earn them.
export const engagements = [
  {
    kind: "Product Improvement Sprint",
    title: "Clearing a backlog before a renewal deadline",
    context: "Example: B2B scheduling SaaS, 3-person team, enterprise renewal in five weeks.",
    problem: "Customer-reported bugs were blocking a renewal, and the only developer was busy on a new module.",
    approach: ["Backlog review; 14 must-ship items agreed", "Two-week sprint with Friday demos on staging", "Regression checklist before each release"],
    delivered: "Agreed fixes shipped, documented and released with a rollback plan.",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    kind: "Feature & Integration",
    title: "Usage-based billing on an existing Stripe setup",
    context: "Example: analytics SaaS moving from flat plans to metered pricing.",
    problem: "Needed metered usage, proration and a customer portal without breaking existing subscriptions.",
    approach: ["Discovery of the current billing flow and edge cases", "Milestones: metering, webhooks, portal, migration", "Staging dry-run of the subscription migration"],
    delivered: "Milestone-by-milestone delivery with release notes and a migration runbook.",
    tech: ["Stripe", "Webhooks", "TypeScript"],
  },
  {
    kind: "AI Feature",
    title: "An AI assistant that drafts replies from your help docs",
    context: "Example: support-tooling SaaS wanting AI without made-up answers.",
    problem: "Customers wanted suggested replies, but the team worried about wrong answers and API costs.",
    approach: ["Retrieval over existing docs, with citations", "Evaluation set of real questions before launch", "Cost caps and a human-approval step"],
    delivered: "A guarded, measurable AI feature behind a feature flag.",
    tech: ["LLM APIs", "Vector search", "Node.js"],
  },
] as const;

// Add genuine, permitted quotes here. The section stays hidden until this has entries.
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

// Founder profile on the About page. The photo is src/content/founder.jpg.
export const founder = {
  name: "Muhammad Ahmad",
  role: "Technical Founder",
  bio: [
    "Muhammad Ahmad is a hands-on engineer who works across the whole product, from interface and API to the database behind them.",
    "That includes building AI into SaaS products: assistants that answer from your own docs, and agents that call your APIs and hand off to a person when it matters.",
  ],
  focus: [
    { title: "Product engineering", text: "Features, dashboards and APIs for live SaaS products." },
    { title: "AI & agents", text: "LLM features, RAG search and multi-agent workflows." },
    { title: "Technical direction", text: "Architecture, scope and trade-offs in plain language." },
  ],
  skills: [
    { label: "React", icon: "react" },
    { label: "Next.js", icon: "nextjs" },
    { label: "Node.js", icon: "node" },
    { label: "PostgreSQL", icon: "postgres" },
    { label: "MongoDB", icon: "mongodb" },
    { label: "LLM APIs", icon: "llm" },
    { label: "RAG", icon: "vector" },
    { label: "AI agents", icon: "agent" },
  ],
} as const;

export const team = [
  { stage: "Now", title: "Direct access", body: "You talk directly to the person doing the work." },
  { stage: "Bench", title: "Vetted specialists", body: "Design, QA and DevOps experts added only when a project needs them." },
  { stage: "Next", title: "Delivery pods", body: "Small teams grown from recurring work, never ahead of it." },
] as const;

// Hero panels around the logo. Order: left-top, left-bottom, right-top, right-bottom.
export type Callout = { index: string; label: string; title: string; text?: string } & (
  | { kind: "tags"; tags: string[] }
  | { kind: "rows"; rows: [string, string][] }
  | { kind: "steps"; steps: string[]; active: number; caption: string }
  | { kind: "checks"; items: string[] }
);

export const heroCallouts: Callout[] = [
  {
    index: "01",
    label: "Who we help",
    title: "Founder-led B2B SaaS",
    text: "A live product, early customers and more roadmap than engineering time.",
    kind: "tags",
    tags: ["Live product", "Early customers", "Lean team"],
  },
  {
    index: "02",
    label: "What we do",
    title: "Four focused services",
    kind: "rows",
    rows: [
      ["Technical audit", services[0].duration],
      ["Improvement sprint", services[1].duration],
      ["Features & integrations", services[2].duration],
      ["Ongoing engineering", services[3].duration],
    ],
  },
  {
    index: "03",
    label: "How we work",
    title: "Fixed scope. Weekly demos.",
    kind: "steps",
    steps: steps.map((s) => s.title),
    active: 2,
    caption: "Written update and staging demo every week",
  },
  {
    index: "04",
    label: "What you get",
    title: "Production-ready. Fully yours.",
    kind: "checks",
    items: ["Code in your repo", "Tests & CI", "Docs & handover", "Full IP ownership"],
  },
];
