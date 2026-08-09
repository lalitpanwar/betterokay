"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, ShieldCheck, Lock, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative bg-[#030303] text-white flex flex-col justify-center items-center px-4 overflow-hidden pt-40 pb-20">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[600px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center z-10">
        {/* Top Floating Tag */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm text-zinc-400 mb-8 backdrop-blur-md"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Global Tech Partners | Seamless Remote Collaboration
         </motion.div>

        {/* Main Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-500 mb-6 max-w-4xl mx-auto leading-[1.1]"
        >
          We Engineer Custom Web Applications & SaaS Platforms
        </motion.h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          From scalable LMS platforms and custom admin dashboards to complex B2B marketplaces. We turn your unique business logic into high-performance digital tools.
        </motion.p>

        {/* Action Buttons using shadcn/ui */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          {/* Primary Button (shadcn button used here) */}
          <Button
            asChild
            className="group gap-2 bg-white text-black hover:bg-zinc-200 text-base py-6 px-6 rounded-xl font-medium w-full sm:w-auto shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <Link href="/contact">
              <Calendar className="w-5 h-5" />
              Schedule 15-Min Zoom Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>

          {/* Secondary Button (shadcn variant="outline" used here) */}
          <Button
            asChild
            variant="outline"
            className="bg-zinc-900/80 hover:bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white text-base py-6 px-6 rounded-xl font-medium w-full sm:w-auto transition-all duration-300"
          >
            <Link href="/portfolio">View Our Case Studies</Link>
          </Button>
        </motion.div>

        {/* International Trust Indicators */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-xs md:text-sm text-zinc-500 border-t border-zinc-900/80 pt-8"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Strict NDAs Signed
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            100% IP Protection
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-500" />
            Timezone Overlap
          </div>
        </motion.div>
      </div>
    </section>
  );
}