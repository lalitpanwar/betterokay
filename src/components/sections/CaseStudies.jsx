"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "AuraHQ — Next-Gen B2B SaaS Dashboard",
    category: "SaaS Product Engineering",
    description:
      "Built a multi-tenant subscription platform with advanced team workspace structures, real-time activity streaming, and seamless global Stripe integration.",
    metrics: ["4 Weeks Delivery", "99.9% System Uptime", "$40k MRR Generated"],
    gradient: "from-purple-600/20 via-indigo-600/5 to-transparent",
    tags: ["Next.js", "Tailwind v4", "Prisma", "PostgreSQL"],
  },
  {
    title: "EduPulse — Enterprise Learning Management System",
    category: "Scalable LMS Platform",
    description:
      "Engineered a high-performance digital learning engine capable of managing 50k+ active corporate employees with granular progress metrics and custom reports generation.",
    metrics: ["6 Weeks Delivery", "50k+ Active Users", "Zero Tech Debt"],
    gradient: "from-emerald-600/20 via-teal-600/5 to-transparent",
    tags: ["Next.js", "Node.js", "GraphQL", "AWS Lambda"],
  },
];

export default function CaseStudies() {
  return (
    <section
      id="portfolio"
      className="bg-[#030303] py-28 px-4 text-white relative overflow-hidden border-t border-zinc-900"
    >
      {/* Background Subtle Spotlight Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-3">
            Proven Results
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-2xl leading-[1.15]">
            Engineered To Deliver Real-World Business Impact
          </h2>
        </div>
        <div>
          <Button
            asChild
            variant="outline"
            className="group gap-1.5 bg-transparent text-zinc-200 border-zinc-800 hover:bg-zinc-900 hover:text-white rounded-md px-6 py-5 transition-all duration-300"
          >
            <Link href="/portfolio">
              View All Case Studies
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Project Layout Stack */}
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`w-full rounded-3xl border border-zinc-900 bg-gradient-to-br ${project.gradient} p-8 md:p-12 flex flex-col lg:flex-row gap-10 items-center justify-between group relative overflow-hidden`}
          >
            {/* Left Side: Content Box */}
            <div className="w-full lg:w-1/2 space-y-6 z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
                {project.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-zinc-200 transition-colors">
                {project.title}
              </h3>
              <p className="font-normal text-zinc-400 text-sm md:text-base leading-relaxed">
                {project.description}
              </p>

              {/* Metrics Pills */}
              <div className="flex flex-wrap gap-4 pt-2">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-4 py-2 rounded-xl text-xs md:text-sm text-zinc-300 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {metric}
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 pt-4">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono text-zinc-500 bg-zinc-900/40 border border-zinc-800/60 px-2.5 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Side: Interactive Action Box (Mockup Placeholder Layout) */}
            <Link
              href="/portfolio"
              className="w-full lg:w-[45%] h-64 md:h-80 bg-zinc-950/80 border border-zinc-800/80 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center cursor-pointer shadow-2xl group/btn"
            >
              <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none" />

              {/* Subtle design block in center */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover/btn:scale-105 transition-transform duration-300 shadow-md">
                <ArrowUpRight className="w-8 h-8 text-zinc-400 group-hover/btn:text-purple-400 transition-colors" />
              </div>
              <span className="mt-4 text-xs font-medium tracking-wider text-zinc-500 group-hover/btn:text-zinc-300 transition-colors uppercase">
                Explore Project Specs
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
