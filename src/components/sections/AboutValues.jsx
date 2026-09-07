"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Gauge, Handshake, GitBranch } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    title: "Engineering Excellence",
    description: "Type-safe code, automated tests, and code review on every PR. We build software the way we'd want to inherit it.",
    icon: <Gauge className="w-5 h-5 text-purple-400" />,
  },
  {
    title: "Security & IP First",
    description: "Enterprise-grade NDAs before any discovery call. Your source code, data, and business logic stay exclusively yours.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
  },
  {
    title: "Radical Transparency",
    description: "Shared sprint boards, weekly demos, and direct chat access to engineers — not account managers relaying messages.",
    icon: <Handshake className="w-5 h-5 text-amber-400" />,
  },
  {
    title: "Built to Scale",
    description: "Clean git history, documented architecture decisions, and infrastructure-as-code so your next hire can ship on day one.",
    icon: <GitBranch className="w-5 h-5 text-blue-400" />,
  },
];

export default function AboutValues() {
  return (
    <section className="bg-[#030303] py-28 px-4 text-white relative overflow-hidden border-t border-zinc-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-3">
            What We Stand For
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-2xl leading-[1.15]">
            The Principles Behind Every Engagement
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="h-full"
            >
              <Card className="border border-white/10 bg-white/5 shadow-none hover:border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl h-full">
                <CardContent className="p-7 flex flex-col gap-4 h-full">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl shrink-0 w-fit">
                    {value.icon}
                  </div>
                  <h3 className="font-bold text-zinc-100 text-lg tracking-tight leading-snug">
                    {value.title}
                  </h3>
                  <p className="font-normal text-zinc-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
