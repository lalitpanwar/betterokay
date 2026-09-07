"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function PageHero({ eyebrow, title, description, crumb, logo, children }) {
  return (
    <section className="relative bg-[#030303] text-white pt-40 pb-20 px-4 overflow-hidden border-b border-zinc-900">
      <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[500px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {crumb && (
          <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-zinc-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-zinc-400">{crumb}</span>
          </div>
        )}

        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 bg-white/5 border border-white/10 py-1.5 rounded-full text-sm text-zinc-400 mb-6 backdrop-blur-md ${
              logo ? "pl-2 pr-4" : "px-4"
            }`}
          >
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element -- small brand asset, no optimization needed
              <img src={logo} alt="" width={20} height={20} className="w-5 h-5 rounded-full bg-white p-0.5" />
            ) : (
              <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            )}
            {eyebrow}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-500 mb-6 leading-[1.1]"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto font-normal leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
