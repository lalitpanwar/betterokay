"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaBanner({
  title = "Have a project in mind? Let's build it.",
  description = "Book a free 15-minute call. No sales pitch — just a straight conversation about scope, timeline, and cost.",
}) {
  return (
    <section className="bg-white py-24 px-4 border-t border-zinc-100">
      <motion.div
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group max-w-4xl mx-auto text-center bg-[#030303] rounded-3xl px-6 md:px-16 py-16 relative overflow-hidden border border-zinc-900 hover:border-purple-500/30 shadow-none hover:shadow-2xl hover:shadow-purple-900/20 transition-[border-color,box-shadow] duration-300 cursor-default"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none group-hover:bg-purple-600/25 transition-colors duration-300" />

        <h2 className="relative z-10 text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 max-w-2xl mx-auto leading-[1.15]">
          {title}
        </h2>
        <p className="relative z-10 text-zinc-400 text-base md:text-lg max-w-xl mx-auto mb-10 font-normal leading-relaxed">
          {description}
        </p>

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="group/btn gap-2 bg-white text-black hover:bg-zinc-200 text-base py-6 px-6 rounded-md font-medium w-full sm:w-auto transition-all duration-300"
          >
            <Link href="/contact#contact-form">
              <Calendar className="w-5 h-5" />
              Schedule a Free 15-Min Call
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
