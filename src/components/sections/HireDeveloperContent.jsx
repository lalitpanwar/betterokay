"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  CheckCircle2,
  MessageSquare,
  UserCheck,
  FileCheck2,
  Rocket,
  ShieldCheck,
  Clock,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: MessageSquare,
    title: "Tell us what you need",
    description: "Share the skills, timeline, and scope on a quick call — no long forms, no sales deck.",
  },
  {
    icon: UserCheck,
    title: "Talk directly to the developer",
    description: "No recruiters, no account managers in between — you speak with the person who'll actually write the code.",
  },
  {
    icon: FileCheck2,
    title: "Scope, NDA & start",
    description: "We agree on timeline and engagement model, sign an NDA if you'd like one, and get moving.",
  },
  {
    icon: Rocket,
    title: "Work ships in sprints",
    description: "Regular updates and working software every 1–2 weeks — never a black box.",
  },
];

const whyPoints = [
  { icon: ShieldCheck, text: "NDA-protected — your code and roadmap stay confidential" },
  { icon: Clock, text: "Working hours that overlap with your team" },
  { icon: FileCheck2, text: "Full IP rights assigned to you, no exceptions" },
];

export default function HireDeveloperContent({ entry }) {
  return (
    <>
      {/* Skills */}
      <section className="bg-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center md:text-left">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
              What They Can Do
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 max-w-2xl leading-[1.15]">
              {entry.name} Skills You Can Hire For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {entry.skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="border-zinc-200 shadow-none rounded-xl h-full transition-all duration-300 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-900/5 hover:-translate-y-0.5">
                  <CardContent className="p-5 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0" />
                    <span className="text-sm font-medium text-zinc-700">{skill}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-24 px-4 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center md:text-left">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 max-w-2xl leading-[1.15]">
              From First Call to Onboarded, in Days
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col gap-4 relative"
              >
                <span className="text-xs font-mono font-bold text-zinc-300">0{index + 1}</span>
                <div className="p-3 bg-slate-50 rounded-xl ring-1 ring-zinc-900/10 w-fit">
                  <step.icon className="w-5 h-5 text-purple-500" />
                </div>
                <h3 className="font-bold text-zinc-900 text-base tracking-tight">{step.title}</h3>
                <p className="text-sm text-zinc-500 font-normal leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-6">
            <Button
              asChild
              className="group gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-base py-6 px-6 rounded-md font-medium w-full sm:w-auto transition-all duration-300"
            >
              <Link href="/contact#contact-form">
                <Calendar className="w-5 h-5" />
                Schedule Your First Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-500">
              {whyPoints.map((point) => (
                <span key={point.text} className="flex items-center gap-1.5">
                  <point.icon className="w-3.5 h-3.5 text-emerald-500" />
                  {point.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
