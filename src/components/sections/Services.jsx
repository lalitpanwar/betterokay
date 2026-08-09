"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, LayoutDashboard, GraduationCap, Network, Layers, Link2, Users } from "lucide-react";
// Naya Card Component import kiya
import ServiceCard from "./ServiceCard";

const servicesData = [
  {
    slug: "saas",
    title: "SaaS Product Engineering",
    description: "Turn your software idea into a subscription product. Built with multi-tenant architecture, automated Stripe billing, and modular user permission matrices.",
    icon: <Layers className="w-5 h-5 text-purple-600" />,
    tag: "Flagship Service",
    isFeatured: true,
  },
  {
    slug: "dashboards",
    title: "Custom Admin Dashboards & ERPs",
    description: "Streamline internal operations, automate spreadsheet tasks, and visualize business data with secure, enterprise-grade control panels built for heavy data loads.",
    icon: <LayoutDashboard className="w-5 h-5 text-amber-500" />,
    tag: "Enterprise Core",
    isFeatured: true,
  },
  {
    slug: "team",
    title: "Remote Full Stack Team",
    description: "Onboard dedicated full-stack developers in just 2 days. Flexible hiring, NDA-protected contracts, IP-rights protection, and complete timezone compatibility.",
    icon: <Users className="w-5 h-5 text-cyan-500" />,
    tag: "High Demand",
    isFeatured: false,
  },
  {
    slug: "api",
    title: "API Development & Integration",
    description: "Build secure, lightning-fast RESTful and GraphQL APIs. Seamlessly connect your custom software with legacy systems, CRMs, and payment gateways.",
    icon: <Link2 className="w-5 h-5 text-blue-500" />,
    isFeatured: false,
  },
  {
    slug: "lms",
    title: "Scalable LMS Platforms",
    description: "Robust digital learning ecosystems built for corporates, schools, and ed-tech startups with multi-role portals, assessments, and real-time analytics.",
    icon: <GraduationCap className="w-5 h-5 text-teal-500" />,
    isFeatured: false,
  },
  {
    slug: "marketplace",
    title: "B2B Marketplaces & Engines",
    description: "Multi-vendor directory platforms and business listing web apps engineered for high traffic, instant elastic search, and structured global communication.",
    icon: <Network className="w-5 h-5 text-emerald-500" />,
    isFeatured: false,
  },
];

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
          className="group hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-orange-600 transition-colors shrink-0"
        >
          View All Services
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* 3-Column Clean Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={index}
            slug={service.slug}
            title={service.title}
            description={service.description}
            icon={service.icon}
            tag={service.tag}
            isFeatured={service.isFeatured}
          />
        ))}
      </div>
    </section>
  );
}