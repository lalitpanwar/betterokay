// Data source for the /hire/[tech] "hire a developer" pages. Add a new
// technology by adding an entry here — no new page/JSX needed, the dynamic
// route and HireDeveloperContent component read straight from this file.
// `slug` is the full URL segment, e.g. /hire/nextjs-developer.
export const hireData = [
  {
    slug: "nextjs-developer",
    name: "Next.js",
    logo: "/logos/nextdotjs.svg",
    idealFor: "SaaS dashboards, marketing sites, and server-rendered web apps that need to load fast and rank well",
    skills: [
      "App Router & React Server Components",
      "API routes & server actions",
      "SEO and Core Web Vitals optimization",
      "Incremental Static Regeneration (ISR)",
      "Authentication & role-based access",
      "TypeScript",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    slug: "react-developer",
    name: "React",
    logo: "/logos/react.svg",
    idealFor: "interactive dashboards, admin panels, and front-end applications with a lot of moving parts",
    skills: [
      "Component architecture & state management",
      "Performance profiling & render optimization",
      "REST & GraphQL data fetching",
      "Design-system / component-library builds",
      "Accessibility (WCAG-aware UI)",
      "TypeScript",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "GraphQL", "Node.js"],
  },
  {
    slug: "nodejs-developer",
    name: "Node.js",
    logo: "/logos/nodedotjs.svg",
    idealFor: "APIs, backend services, and the systems that connect your product's moving pieces",
    skills: [
      "REST & GraphQL API design",
      "Database schema design (SQL & NoSQL)",
      "Authentication & authorization",
      "Third-party integrations (payments, CRMs)",
      "Queueing & background jobs",
      "Load testing & performance tuning",
    ],
    stack: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Docker"],
  },
];

export function getHireEntry(slug) {
  return hireData.find((entry) => entry.slug === slug);
}
