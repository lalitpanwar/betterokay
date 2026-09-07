"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function ServiceCard({ slug, title, description, icon, tag, isFeatured }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 relative border
        ${isFeatured 
          ? "border-purple-500/40 bg-gradient-to-b from-purple-50/10 to-transparent" 
          : "border-zinc-200"
        }`}
    >
      {/* Top Right Mini Tag for Priority */}
      {tag && (
        <span className={`absolute top-4 right-4 text-[9px] tracking-widest uppercase font-bold px-2 py-0.5 rounded
          ${isFeatured 
            ? "text-purple-700 bg-purple-50 border border-purple-100" 
            : "text-zinc-500 bg-zinc-50 border border-zinc-100"
          }`}
        >
          {tag}
        </span>
      )}

      {/* 1. Header Portion (Icon + Title) */}
      <div className="p-6  border-b border-gray-900/5 bg-gray-50 md:p-8 flex items-center gap-4 pr-24">
        <div className="p-3 bg-white rounded-lg ring-1 ring-gray-900/10 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <h3 className="font-bold text-zinc-900 text-lg md:text-xl tracking-tight leading-snug">
          {title}
        </h3>
      </div>

      {/* Subtle Divider Line */}
      <div className="w-full h-[1px] bg-zinc-100" />

      {/* 2. Content Portion */}
      <div className="p-6 md:p-8 flex flex-col justify-between flex-grow space-y-6">
        <p className="font-normal text-zinc-500 text-sm md:text-base leading-relaxed">
          {description}
        </p>

        {/* Action Link */}
        <Link
          href={`/services${slug ? `#${slug}` : ""}`}
          className="inline-flex items-center gap-0.5 text-purple-600 font-semibold text-sm hover:text-purple-700 transition-colors cursor-pointer group w-fit"
        >
          <span>Learn more</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}