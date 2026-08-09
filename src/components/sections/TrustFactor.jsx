"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, MessagesSquare, Code, Globe2 } from "lucide-react";
// shadcn core components standard design orientation
import { Card, CardContent } from "@/components/ui/card";

const trustPoints = [
  {
    title: "Transparent Communication",
    description: "Regular sprint updates and milestone tracking via Slack, Teams, and Jira. No ghosting, no friction. You are always in the loop.",
    icon: <MessagesSquare className="w-5 h-5 text-purple-400" />,
  },
  {
    title: "IP Protection & Security",
    description: "Your source code and business ideas are legally protected. We sign enterprise-grade NDAs before kicking off any discussion.",
    icon: <ShieldAlert className="w-5 h-5 text-amber-400" />,
  },
  {
    title: "Clean, Maintainable Code",
    description: "We build with future-ready architecture, full documentation, and robust QA testing so your app can scale seamlessly without technical debt.",
    icon: <Code className="w-5 h-5 text-blue-400" />,
  },
];

export default function TrustFactor() {
  return (
    /* 💥 CHANGE HERE: White background ko badal kar pure immersive black (#030303) kar diya */
    <section id="why-us" className="bg-[#030303] py-28 px-4 relative overflow-hidden border-t border-zinc-900 text-white">
      
      {/* Background Subtle Spotlight Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-zinc-500 uppercase justify-center md:justify-start">
              <Globe2 className="w-4 h-4 text-purple-500 animate-pulse" />
              <span>The Global Trust Factor</span>
            </div>
            {/* Title Text is now pure white */}
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-2xl leading-[1.15]">
              Engineered for Global Remote Collaboration
            </h2>
          </div>
        </div>

        {/* 3-Column Symmetrical Grid using shadcn Cards adapted for Dark Mode */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              {/* 💥 CHANGE HERE: Cards are now dark (zinc-950) with tight borders */}
              <Card className="border-zinc-900 border border-white/10 bg-white/5 shadow-none hover:border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl h-full overflow-hidden">
                <CardContent className="p-8 flex flex-col gap-5 items-start h-full justify-between">
                  
                  <div className="space-y-4 w-full">
                    {/* Dark Optimized Icon Box */}
                    <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl shrink-0 shadow-inner w-fit">
                      {point.icon}
                    </div>

                    {/* Content Data with subtle text values */}
                    <div className="space-y-2">
                      <h3 className="font-bold text-zinc-100 text-lg md:text-xl tracking-tight leading-snug">
                        {point.title}
                      </h3>
                      <p className="font-light text-zinc-400 text-sm md:text-base leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}