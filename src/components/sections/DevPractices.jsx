"use client";
import React from "react";
import { motion } from "framer-motion";
import { TestTube2, GitPullRequest, Boxes, ShieldCheck } from "lucide-react";

const practices = [
  {
    icon: <GitPullRequest className="w-5 h-5 text-purple-500" />,
    title: "Code Review on Every PR",
    description: "No code reaches main without a second engineer's review — consistent naming, patterns, and edge-case coverage.",
  },
  {
    icon: <TestTube2 className="w-5 h-5 text-amber-500" />,
    title: "Automated Testing",
    description: "Unit and integration tests run in CI on every push. Critical flows get end-to-end coverage before launch.",
  },
  {
    icon: <Boxes className="w-5 h-5 text-cyan-500" />,
    title: "Infrastructure as Code",
    description: "Environments are reproducible and documented — no manual server configuration that only one person understands.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
    title: "Security by Default",
    description: "Dependency scanning, environment secrets management, and OWASP-aligned practices baked into every build.",
  },
];

export default function DevPractices() {
  return (
    <section className="bg-slate-50 py-24 px-4 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            How We Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 max-w-2xl leading-[1.15]">
            Engineering Practices Behind Every Build
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {practices.map((practice, index) => (
            <motion.div
              key={practice.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col gap-4"
            >
              <div className="p-3 bg-zinc-50 rounded-xl ring-1 ring-zinc-900/10 w-fit">
                {practice.icon}
              </div>
              <h3 className="font-bold text-zinc-900 text-base tracking-tight">
                {practice.title}
              </h3>
              <p className="text-sm text-zinc-500 font-normal leading-relaxed">
                {practice.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
