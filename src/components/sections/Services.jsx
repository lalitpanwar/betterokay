"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, LayoutDashboard, GraduationCap, Network, Layers, Link2, Users } from "lucide-react";
import ServiceCard from "./ServiceCard";
import { servicesData } from "@/lib/servicesData";

// Icon + color mapping tuned for this section's light (white/slate) card
// background — kept separate from servicesData's dark-mode iconColor.
const iconBySlug = {
  saas: { Icon: Layers, color: "text-purple-600" },
  dashboards: { Icon: LayoutDashboard, color: "text-amber-500" },
  team: { Icon: Users, color: "text-cyan-500" },
  api: { Icon: Link2, color: "text-blue-500" },
  lms: { Icon: GraduationCap, color: "text-teal-500" },
  marketplace: { Icon: Network, color: "text-emerald-500" },
};

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 py-28 px-4 relative overflow-hidden">

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
        <div>
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            Our Core Expertise
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 max-w-3xl leading-[1.15]">
            Custom Web Applications Built For Global Industry Demands
          </h2>
        </div>
        <Link
          href="/services"
          className="group hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-purple-600 transition-colors shrink-0"
        >
          View All Services
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* 3-Column Clean Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
        {servicesData.map((service) => {
          const { Icon, color } = iconBySlug[service.slug];
          return (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              description={service.description}
              icon={<Icon className={`w-5 h-5 ${color}`} />}
              tag={service.tag}
              isFeatured={service.isFeatured}
            />
          );
        })}
      </div>
    </section>
  );
}
