"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/faqData";

export default function ContactFAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-24 px-4 border-t border-zinc-100 scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            Frequently Asked
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
            Common Questions
          </h2>
        </div>

        <Accordion type="single" collapsible defaultValue="faq-0" className="w-full space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.q}
              value={`faq-${index}`}
              className="border border-zinc-200 bg-white rounded-2xl px-6 data-[state=open]:border-zinc-300 transition-colors duration-300"
            >
              <AccordionTrigger className="hover:no-underline py-5 cursor-pointer text-left text-base font-semibold text-zinc-900">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm text-zinc-500 leading-relaxed font-normal">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
