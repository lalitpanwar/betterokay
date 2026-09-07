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

      {/* Geometric Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 100%)",
        }}
      />

      {/* Floating Geometric Shapes */}
      <motion.div
        aria-hidden="true"
        className="absolute top-28 left-[8%] w-20 h-20 border border-purple-500/20 rounded-xl pointer-events-none hidden md:block"
        style={{ rotate: 12 }}
        animate={{ y: [0, -14, 0], rotate: [12, 20, 12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-24 right-[10%] w-28 h-28 border border-white/10 rounded-full pointer-events-none hidden md:block"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 right-[18%] w-3 h-3 bg-purple-500/40 rounded-full pointer-events-none hidden md:block"
        animate={{ y: [0, -10, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-40 right-[28%] w-10 h-10 border border-emerald-500/20 rotate-45 pointer-events-none hidden lg:block"
        animate={{ rotate: [45, 90, 45] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-5xl mx-auto text-center z-10">
        {/* Top Floating Tag */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm text-zinc-400 mb-8 backdrop-blur-md"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          India-Based, Globally Trusted | Seamless Remote Collaboration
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
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-normal leading-relaxed"
        >
          Whatever your business runs on — a customer portal, an internal tool, a marketplace, or something no one has built before — we design and ship it as working software, shaped around how you actually work.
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
            className="group gap-2 bg-white text-black hover:bg-zinc-200 text-base py-6 px-6 rounded-md font-medium w-full sm:w-auto shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <Link href="/contact#contact-form">
              <Calendar className="w-5 h-5" />
              Schedule a Free 15-Min Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>

        {/* Trust Indicators */}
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
            On-Time Delivery
          </div>
        </motion.div>
      </div>
    </section>
  );
}