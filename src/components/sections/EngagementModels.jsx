"use client";
import React from "react";
import { motion } from "framer-motion";
import { Rocket, Users2, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const models = [
  {
    icon: <Rocket className="w-5 h-5 text-purple-400" />,
    title: "MVP Sprint",
    duration: "2–4 Weeks",
    description:
      "Fixed-scope, fixed-price build to validate an idea fast. One core flow, production-ready, launched.",
  },
  {
    icon: <Target className="w-5 h-5 text-amber-400" />,
    title: "Fixed-Scope Project",
    duration: "4–12 Weeks",
    description:
      "A defined feature set, a locked timeline, and a locked budget. Best for a clear roadmap with known requirements.",
  },
  {
    icon: <Users2 className="w-5 h-5 text-cyan-400" />,
    title: "Dedicated Team",
    duration: "Ongoing, Monthly",
    description:
      "Embed one or more engineers directly into your sprints for continuous, long-term product development.",
  },
];

export default function EngagementModels() {
  return (
    <section className="bg-[#030303] py-24 px-4 text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-3">
            How We Engage
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl leading-[1.15]">
            Pick the Model That Fits Your Stage
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {models.map((model, index) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card className="border border-white/10 bg-white/5 shadow-none hover:border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl h-full">
                <CardContent className="p-8 flex flex-col gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl w-fit">
                    {model.icon}
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-zinc-100 text-lg tracking-tight">
                      {model.title}
                    </h3>
                    <span className="text-xs font-mono text-zinc-500 shrink-0">
                      {model.duration}
                    </span>
                  </div>
                  <p className="font-normal text-zinc-400 text-sm leading-relaxed">
                    {model.description}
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
