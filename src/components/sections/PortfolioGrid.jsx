"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const categories = ["All", "SaaS", "Dashboards", "LMS", "Marketplace", "API"];

const projects = [
  {
    title: "AuraHQ — Next-Gen B2B SaaS Dashboard",
    category: "SaaS",
    description:
      "A multi-tenant subscription platform with team workspace structures, real-time activity streaming, and seamless global Stripe integration.",
    metrics: ["4 Weeks Delivery", "99.9% Uptime", "$40k MRR Generated"],
    gradient: "from-purple-600/20 via-indigo-600/5 to-transparent",
    tags: ["Next.js", "Tailwind v4", "Prisma", "PostgreSQL"],
  },
  {
    title: "EduPulse — Enterprise Learning Management System",
    category: "LMS",
    description:
      "A high-performance learning engine managing 50k+ active corporate employees with granular progress metrics and custom report generation.",
    metrics: ["6 Weeks Delivery", "50k+ Active Users", "Zero Tech Debt"],
    gradient: "from-emerald-600/20 via-teal-600/5 to-transparent",
    tags: ["Next.js", "Node.js", "GraphQL", "AWS S3"],
  },
  {
    title: "NexMarket — Multi-Vendor B2B Marketplace",
    category: "Marketplace",
    description:
      "A vendor directory and RFQ engine connecting manufacturers with buyers across 12 countries, with escrow payments and in-app negotiation.",
    metrics: ["8 Weeks Delivery", "1,200+ Vendors Onboarded", "Sub-200ms Search"],
    gradient: "from-amber-600/20 via-orange-600/5 to-transparent",
    tags: ["Next.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    title: "FlowDesk — Internal Operations ERP",
    category: "Dashboards",
    description:
      "A unified control panel replacing 6 disconnected spreadsheets — inventory, invoicing, and team scheduling in one real-time dashboard.",
    metrics: ["5 Weeks Delivery", "70% Faster Reporting", "12 Teams Migrated"],
    gradient: "from-blue-600/20 via-cyan-600/5 to-transparent",
    tags: ["React", "Node.js", "PostgreSQL", "GraphQL"],
  },
  {
    title: "PulseAPI — Unified Payments Integration Layer",
    category: "API",
    description:
      "A single GraphQL gateway unifying Stripe, Razorpay, and PayPal for a multi-region SaaS billing system, cutting integration time by half.",
    metrics: ["3 Weeks Delivery", "3 Gateways Unified", "99.95% Webhook Reliability"],
    gradient: "from-rose-600/20 via-pink-600/5 to-transparent",
    tags: ["Node.js", "GraphQL", "Redis"],
  },
  {
    title: "HireLoop — Remote Hiring & Onboarding SaaS",
    category: "SaaS",
    description:
      "An applicant tracking and remote onboarding platform with e-signature contracts, background-check integrations, and team analytics.",
    metrics: ["6 Weeks Delivery", "3k+ Candidates Processed", "40% Faster Hiring"],
    gradient: "from-violet-600/20 via-purple-600/5 to-transparent",
    tags: ["Next.js", "TypeScript", "Prisma", "AWS"],
  },
];

export default function PortfolioGrid() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section className="bg-[#030303] py-24 px-4 text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-14 justify-center md:justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                active === cat
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`rounded-3xl border border-zinc-900 bg-gradient-to-br ${project.gradient} p-8 flex flex-col gap-6 group relative overflow-hidden`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
                  {project.category}
                </span>
                <ArrowUpRight className="w-5 h-5 text-zinc-600 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-snug">
                {project.title}
              </h3>
              <p className="font-light text-zinc-400 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="flex items-center gap-1.5 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-lg text-xs text-zinc-300 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    {metric}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1 border-t border-zinc-900 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono text-zinc-500 bg-zinc-900/40 border border-zinc-800/60 px-2.5 py-1 rounded mt-3"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-zinc-500 py-20">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
}
