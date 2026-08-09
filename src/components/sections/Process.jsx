"use client";
import React from "react";
import { Terminal, Compass, Cpu, Rocket } from "lucide-react";
// shadcn official Accordion components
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
    description: "Hum aapke software concept ko samajhte hain, system flows design karte hain, database schemas taiyar karte hain, aur poora technical road-map structure karte hain taaki future mein koi blockages na aayein."
  },
  {
    id: "step-2",
    num: "02",
    title: "Sprint-Based Agile Engineering",
    icon: <Terminal className="w-5 h-5 text-blue-400" />,
    description: "Next.js aur clean structure ke sath scalable code-base shuru hota hai. Hum har hafte ya do hafte ke sprints mein real-working models deploy karte hain, jise aap live Vercel environment par track kar sakte hain."
  },
  {
    id: "step-3",
    num: "03",
    title: "Quality Assurance & Heavy Testing",
    icon: <Cpu className="w-5 h-5 text-amber-400" />,
    description: "API endpoints ko stress-test kiya jata hai, component renders optimize kiye jaate hain, aur edge cases ko thorough QA pipeline se guzara jata hai taaki zero-bug product deliver ho."
  },
  {
    id: "step-4",
    num: "04",
    title: "Production Deployment & Handover",
    icon: <Rocket className="w-5 h-5 text-emerald-400" />,
    description: "Aapka platform live AWS ya Vercel production servers par ship kiya jata hai. Iske sath hi poori clean Git repository, documentation, aur exclusive intellectual property (IP) rights aapko handover kar diye jaate hain."
  }
];

export default function Process() {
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

        {/* shadcn UI Accordion Wrapper */}
        <Accordion type="single" collapsible defaultValue="step-1" className="w-full space-y-4">
          {processSteps.map((step) => (
            <AccordionItem 
              key={step.id} 
              value={step.id} 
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

              <AccordionContent className="pb-6 pt-2 pl-[3.5rem] md:pl-[4.5rem] text-sm md:text-base font-light text-zinc-400 leading-relaxed max-w-3xl">
                {step.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  );
}