// Plain service data (no JSX) shared between the client-rendered services
// section and server-rendered schema/metadata that needs the same list.
export const servicesData = [
  {
    slug: "saas",
    tag: "Flagship Service",
    iconColor: "text-purple-400",
    title: "SaaS Product Engineering",
    description:
      "Turn your software idea into a subscription product. We architect multi-tenant systems from day one so you can onboard your first customer and your thousandth without a rebuild.",
    includes: [
      "Multi-tenant architecture & data isolation",
      "Stripe / Paddle subscription billing & metered usage",
      "Role-based access control & team workspaces",
      "Onboarding flows, usage analytics & admin panel",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Stripe"],
  },
  {
    slug: "dashboards",
    tag: "Enterprise Core",
    iconColor: "text-amber-400",
    title: "Custom Admin Dashboards & ERPs",
    description:
      "Replace the spreadsheet chaos with a control panel built around how your team actually works — not a generic template forced onto your process.",
    includes: [
      "Role-based internal tooling & audit logs",
      "Real-time data visualization & reporting",
      "Bulk import/export & third-party system sync",
      "Optimized for heavy tables and large datasets",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "GraphQL"],
  },
  {
    slug: "team",
    tag: "High Demand",
    iconColor: "text-cyan-400",
    title: "Remote Full Stack Teams",
    description:
      "Extend your engineering capacity without the hiring overhead. Onboard vetted, senior full-stack developers who slot directly into your sprints.",
    includes: [
      "Dedicated developers, onboarded in ~2 days",
      "Full timezone overlap with your core team",
      "NDA-protected, IP-rights assigned to you",
      "Flexible scale up/down month to month",
    ],
    stack: ["React", "Node.js", "TypeScript", "AWS"],
  },
  {
    slug: "api",
    tag: null,
    iconColor: "text-blue-400",
    title: "API Development & Integration",
    description:
      "Ship secure, well-documented REST or GraphQL APIs, or connect your product to the CRMs, payment gateways, and legacy systems it needs to talk to.",
    includes: [
      "REST & GraphQL API design and documentation",
      "Webhooks, rate limiting & versioning strategy",
      "Third-party integrations (CRM, payments, auth)",
      "Load testing for high-traffic endpoints",
    ],
    stack: ["Node.js", "GraphQL", "Redis", "Docker"],
  },
  {
    slug: "lms",
    tag: null,
    iconColor: "text-teal-400",
    title: "Scalable LMS Platforms",
    description:
      "Digital learning ecosystems for corporates, schools, and ed-tech startups — built to handle thousands of concurrent learners without breaking a sweat.",
    includes: [
      "Multi-role portals (admin, instructor, learner)",
      "Course builder, assessments & certifications",
      "Progress tracking & cohort-level analytics",
      "Video streaming & content delivery at scale",
    ],
    stack: ["Next.js", "PostgreSQL", "AWS S3", "GraphQL"],
  },
  {
    slug: "marketplace",
    tag: null,
    iconColor: "text-emerald-400",
    title: "B2B Marketplaces & Engines",
    description:
      "Multi-vendor directory platforms and business listing engines engineered for high traffic, fast search, and structured global communication between parties.",
    includes: [
      "Multi-vendor onboarding & verification flows",
      "Elastic, faceted search & filtering",
      "In-app messaging & notification systems",
      "Commission, payout & escrow logic",
    ],
    stack: ["Next.js", "PostgreSQL", "Redis", "Docker"],
  },
];
