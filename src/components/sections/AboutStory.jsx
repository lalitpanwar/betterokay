"use client";
import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "40+", label: "Products Shipped" },
  { value: "6", label: "Countries Served" },
  { value: "98%", label: "Client Retention" },
  { value: "4 Weeks", label: "Avg. MVP Delivery" },
];

export default function AboutStory() {
  return (
    <section className="bg-white py-28 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            Our Story
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-6 leading-[1.15]">
            We started as three engineers frustrated with slow agencies.
          </h2>
          <div className="space-y-5 text-zinc-600 font-normal leading-relaxed text-base md:text-lg">
            <p>
              Better Okay began with a simple observation: founders and operators kept describing
              the same pain — long discovery phases, vague timelines, and code they didn&apos;t
              own at the end of it. We built the agency we wished existed when we were the client.
            </p>
            <p>
              Today we&apos;re a distributed team of product engineers, designers, and QA
              specialists working across time zones to ship SaaS platforms, internal tools, and
              learning systems for startups and enterprise teams alike. Every engagement starts
              with an NDA and ends with a clean handover — full source, full documentation, full
              IP rights.
            </p>
            <p>
              We stay deliberately small. That means the engineers who scope your project are the
              same ones who ship it, sprint after sprint, until it&apos;s live.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-5"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-zinc-200 bg-slate-50 p-8 flex flex-col gap-2"
            >
              <span className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
                {stat.value}
              </span>
              <span className="text-sm text-zinc-500 font-medium">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
