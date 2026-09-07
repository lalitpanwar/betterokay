"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, MessagesSquare, PlayCircle, RefreshCcw } from "lucide-react";

const rituals = [
  {
    day: "Day 1",
    icon: <Calendar className="w-5 h-5 text-purple-500" />,
    title: "Sprint Kickoff",
    description: "We confirm scope, priorities, and acceptance criteria for the sprint together.",
  },
  {
    day: "Daily",
    icon: <MessagesSquare className="w-5 h-5 text-amber-500" />,
    title: "Async Standups",
    description: "A short written update in your group chat — what shipped, what's next, what's blocked.",
  },
  {
    day: "Sprint End",
    icon: <PlayCircle className="w-5 h-5 text-cyan-500" />,
    title: "Live Demo",
    description: "You see working software on a real environment, not slides or screenshots.",
  },
  {
    day: "Sprint End",
    icon: <RefreshCcw className="w-5 h-5 text-emerald-500" />,
    title: "Retro & Re-plan",
    description: "We adjust scope and priorities based on what we learned, before the next sprint starts.",
  },
];

export default function SprintCadence() {
  return (
    <section className="bg-slate-50 py-24 px-4 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            Sprint Cadence
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 max-w-2xl leading-[1.15]">
            What a Working Week Looks Like
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rituals.map((ritual, index) => (
            <motion.div
              key={ritual.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 bg-zinc-50 rounded-xl ring-1 ring-zinc-900/10 w-fit">
                  {ritual.icon}
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">
                  {ritual.day}
                </span>
              </div>
              <h3 className="font-bold text-zinc-900 text-base tracking-tight">
                {ritual.title}
              </h3>
              <p className="text-sm text-zinc-500 font-normal leading-relaxed">
                {ritual.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
