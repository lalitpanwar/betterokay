"use client";
import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "They shipped our MVP in under a month and the code quality was better than what our previous in-house attempt produced in a quarter. Communication was constant — never had to chase an update.",
    name: "Alex Reyes",
    role: "Founder, AuraHQ",
  },
  {
    quote:
      "We handed them a messy spec and a tight deadline. They pushed back on scope where it mattered, built exactly what our operations team needed, and documented all of it.",
    name: "Priya Nair",
    role: "COO, FlowDesk",
  },
  {
    quote:
      "Full IP handover, clean git history, zero surprises. We now run the platform entirely in-house and their onboarding docs made that transition painless.",
    name: "Marcus Webb",
    role: "CTO, EduPulse",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            Client Feedback
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 max-w-2xl leading-[1.15]">
            What It&apos;s Like to Work With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-zinc-200 bg-slate-50 p-8 flex flex-col gap-5"
            >
              <Quote className="w-6 h-6 text-purple-300" />
              <p className="text-zinc-700 text-sm leading-relaxed font-normal flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-zinc-200">
                <p className="text-sm font-bold text-zinc-900">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
