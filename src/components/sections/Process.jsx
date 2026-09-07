"use client";
import React, { useState } from "react";
import { Terminal, Compass, Cpu, Rocket } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const processSteps = [
  {
    id: "step-1",
    num: "01",
    title: "Discovery & Architecture",
    icon: <Compass className="w-5 h-5 text-purple-400" />,
    description: "We get to know your software concept in depth, design the system flows, prepare the database schema, and structure a complete technical roadmap so no blockers appear down the line."
  },
  {
    id: "step-2",
    num: "02",
    title: "Sprint-Based Agile Engineering",
    icon: <Terminal className="w-5 h-5 text-blue-400" />,
    description: "A scalable codebase takes shape with Next.js and a clean architecture from day one. We deploy real, working builds every one or two weeks, which you can track live on a Vercel preview environment."
  },
  {
    id: "step-3",
    num: "03",
    title: "Quality Assurance & Heavy Testing",
    icon: <Cpu className="w-5 h-5 text-amber-400" />,
    description: "API endpoints are stress-tested, component renders are optimized, and edge cases are run through a thorough QA pipeline so we ship a zero-bug product."
  },
  {
    id: "step-4",
    num: "04",
    title: "Production Deployment & Handover",
    icon: <Rocket className="w-5 h-5 text-emerald-400" />,
    description: "Your platform ships to production on AWS or Vercel. Alongside it, you receive the full clean Git repository, documentation, and exclusive intellectual property (IP) rights on final handover."
  }
];

export default function Process() {
  const [openItem, setOpenItem] = useState("step-1");

  return (
    <section id="process" className="bg-[#030303] py-28 px-4 text-white relative overflow-hidden border-t border-zinc-900">
      
      {/* Background Subtle Neon Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-3">Workflow</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-2xl leading-[1.15]">
            Our Execution Blueprint: From Concept to Production Live
          </h2>
        </div>

        {/* shadcn UI Accordion Wrapper — opens on hover, always keeps one step open */}
        <Accordion type="single" value={openItem} onValueChange={(value) => value && setOpenItem(value)} className="w-full space-y-4">
          {processSteps.map((step) => (
            <AccordionItem
              key={step.id}
              value={step.id}
              onMouseEnter={() => setOpenItem(step.id)}
              className="border border-zinc-900 bg-zinc-950/40 rounded-2xl px-6 md:px-8 data-[state=open]:border-zinc-800 transition-colors duration-300"
            >
              <AccordionTrigger className="hover:no-underline py-6 group cursor-pointer">
                <div className="flex items-center gap-4 md:gap-6 text-left">
                  {/* Step Number */}
                  <span className="font-mono text-xs font-bold text-zinc-600 group-data-[state=open]:text-purple-400 transition-colors">
                    {step.num}
                  </span>
                  
                  {/* Icon Box */}
                  <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl shrink-0 group-data-[state=open]:border-purple-500/20 transition-colors">
                    {step.icon}
                  </div>

                  {/* Step Title */}
                  <span className="text-base md:text-xl font-bold tracking-tight text-zinc-300 group-hover:text-white group-data-[state=open]:text-white transition-colors">
                    {step.title}
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="pb-6 pt-2 pl-[3.5rem] md:pl-[4.5rem] text-sm md:text-base font-normal text-zinc-400 leading-relaxed max-w-3xl">
                {step.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  );
}