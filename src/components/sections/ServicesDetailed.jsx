"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  GraduationCap,
  Network,
  Layers,
  Link2,
  Users,
  CheckCircle2,
} from "lucide-react";
import { servicesData } from "@/lib/servicesData";

const iconBySlug = {
  saas: Layers,
  dashboards: LayoutDashboard,
  team: Users,
  api: Link2,
  lms: GraduationCap,
  marketplace: Network,
};

const services = servicesData.map((service) => ({
  ...service,
  Icon: iconBySlug[service.slug],
}));

export default function ServicesDetailed() {
  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.slug}
            id={service.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group scroll-mt-28 rounded-3xl border border-zinc-200 bg-slate-50 p-8 md:p-12 transition-all duration-300 hover:border-purple-200 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/5"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-10">
              <div className="md:w-2/5 shrink-0 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-xl ring-1 ring-zinc-900/10 shrink-0 transition-colors duration-300 group-hover:ring-purple-200 group-hover:bg-purple-50">
                    <service.Icon className="w-6 h-6 text-zinc-900" />
                  </div>
                  {service.tag && (
                    <span className="text-[10px] tracking-widest uppercase font-bold px-2 py-1 rounded text-purple-700 bg-purple-50 border border-purple-100">
                      {service.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight leading-snug">
                  {service.title}
                </h3>
                <p className="text-zinc-500 font-normal leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-zinc-500 bg-white border border-zinc-200 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.includes.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-white border border-zinc-200 rounded-xl p-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-600 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
