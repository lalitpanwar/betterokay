"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaBanner({
  title = "Have a project in mind? Let's build it.",
  description = "Book a free 15-minute call. No sales pitch — just a straight conversation about scope, timeline, and cost.",
}) {
  return (
    <section className="bg-white py-24 px-4 border-t border-zinc-100">
      <div className="max-w-4xl mx-auto text-center bg-[#030303] rounded-3xl px-6 md:px-16 py-16 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none" />

        <h2 className="relative z-10 text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 max-w-2xl mx-auto leading-[1.15]">
          {title}
        </h2>
        <p className="relative z-10 text-zinc-400 text-base md:text-lg max-w-xl mx-auto mb-10 font-light leading-relaxed">
          {description}
        </p>

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="group gap-2 bg-white text-black hover:bg-zinc-200 text-base py-6 px-6 rounded-xl font-medium w-full sm:w-auto transition-all duration-300"
          >
            <Link href="/contact">
              <Calendar className="w-5 h-5" />
              Schedule 15-Min Zoom Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="bg-transparent border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white text-base py-6 px-6 rounded-xl font-medium w-full sm:w-auto transition-all duration-300"
          >
            <Link href="/portfolio">View Our Case Studies</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
