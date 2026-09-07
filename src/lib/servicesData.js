// Plain service data (no JSX) shared between the homepage cards, the /services
// detail page, and server-rendered schema/metadata — edit copy here once.
export const servicesData = [
  {
    slug: "saas",
    tag: "Flagship Service",
    isFeatured: true,
    iconColor: "text-purple-400",
    title: "SaaS Product Engineering",
    description:
      "Turn your idea into a subscription product people can sign up for and pay you every month — built to handle your first customer and your ten-thousandth, without needing a rebuild later.",
    includes: [
      "Secure logins with each customer's data kept separate",
      "Online payments & subscription billing built in",
      "Team accounts with different access levels",
      "Onboarding flow, usage tracking & an admin panel",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Stripe"],
  },
  {
    slug: "dashboards",
    tag: "Enterprise Core",
    isFeatured: true,
    iconColor: "text-amber-400",
    title: "Custom Admin Dashboards & ERPs",
    description:
      "Replace messy spreadsheets and manual reports with one secure dashboard where your team can see, manage, and act on business data in real time.",
    includes: [
      "Different access levels for different team roles",
      "Live charts and reports, not static spreadsheets",
      "Import/export data & connect your other tools",
      "Stays fast even with very large amounts of data",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "GraphQL"],
  },
  {
    slug: "team",
    tag: "High Demand",
    isFeatured: false,
    iconColor: "text-cyan-400",
    title: "Remote Full Stack Teams",
    description:
      "Add experienced developers to your team in days, not months — to build faster, cover a gap, or ship something your in-house team doesn't have time for.",
    includes: [
      "Developers ready to start in about 2 days",
      "Working hours that overlap with your team",
      "Signed NDA — the code and rights are yours",
      "Scale the team up or down, month to month",
    ],
    stack: ["React", "Node.js", "TypeScript", "AWS"],
  },
  {
    slug: "api",
    tag: null,
    isFeatured: false,
    iconColor: "text-blue-400",
    title: "API Development & Integration",
    description:
      "Connect the software you already use — your CRM, payment provider, or older systems — so information moves between them automatically instead of manual copy-pasting.",
    includes: [
      "Clean, documented connections between your tools",
      "Reliable even under heavy day-to-day traffic",
      "Works with CRMs, payment tools & older systems",
      "Tested thoroughly so it doesn't break as you grow",
    ],
    stack: ["Node.js", "GraphQL", "Redis", "Docker"],
  },
  {
    slug: "lms",
    tag: null,
    isFeatured: false,
    iconColor: "text-teal-400",
    title: "Scalable LMS Platforms",
    description:
      "Course platforms for training your employees, students, or customers — with separate logins for admins, instructors, and learners, plus built-in progress tracking.",
    includes: [
      "Separate logins for admins, teachers & learners",
      "Course builder, tests & certificates",
      "See who's progressing and who's stuck",
      "Handles video and thousands of learners at once",
    ],
    stack: ["Next.js", "PostgreSQL", "AWS S3", "GraphQL"],
  },
  {
    slug: "marketplace",
    tag: null,
    isFeatured: false,
    iconColor: "text-emerald-400",
    title: "B2B Marketplaces & Engines",
    description:
      "A platform where multiple buyers and sellers can list, search, and do business with each other — built to stay fast even with heavy daily traffic.",
    includes: [
      "Vendors can sign up and get verified",
      "Fast, filterable search across listings",
      "Built-in messaging between buyers & sellers",
      "Handles commissions & payouts automatically",
    ],
    stack: ["Next.js", "PostgreSQL", "Redis", "Docker"],
  },
];
