"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_LOCATION,
} from "@/lib/contactData";

const budgets = ["$5k – $15k", "$15k – $40k", "$40k – $100k", "$100k+", "Not sure yet"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", budget: budgets[1], message: "" });
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Please enter a valid email.";
    if (!form.message.trim()) nextErrors.message = "Tell us a bit about the project.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`New project inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "—"}\nBudget: ${form.budget}\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-6 order-2 lg:order-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Jordan Smith"
                value={form.name}
                onChange={update("name")}
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="jordan@company.com"
                value={form.email}
                onChange={update("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="company">Company (optional)</Label>
              <Input
                id="company"
                placeholder="Acme Inc."
                value={form.company}
                onChange={update("company")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">Estimated Budget</Label>
              <select
                id="budget"
                value={form.budget}
                onChange={update("budget")}
                className="flex h-9 w-full min-w-0 rounded-lg border border-zinc-200 bg-white px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-zinc-400 focus-visible:ring-2 focus-visible:ring-zinc-200 cursor-pointer"
              >
                {budgets.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Project Details</Label>
            <Textarea
              id="message"
              rows={6}
              placeholder="What are you building? What's the timeline you're working with?"
              value={form.message}
              onChange={update("message")}
              aria-invalid={!!errors.message}
            />
            {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
          </div>

          <Button
            type="submit"
            className="group gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-base py-6 px-6 rounded-xl font-medium w-full sm:w-auto transition-all duration-300"
          >
            Send Project Inquiry
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-zinc-400">
            Submitting opens your email client with these details pre-filled to {CONTACT_EMAIL}.
          </p>
        </form>

        {/* Sidebar */}
        <div className="order-1 lg:order-2 space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-slate-50 p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg ring-1 ring-zinc-900/10 shrink-0">
                <Mail className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Email Us</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg ring-1 ring-zinc-900/10 shrink-0">
                <Phone className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Call Us</p>
                <a href={`tel:${CONTACT_PHONE_HREF}`} className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg ring-1 ring-zinc-900/10 shrink-0">
                <Clock className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Response Time</p>
                <p className="text-sm text-zinc-500">Within 24 hours, Mon–Fri</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg ring-1 ring-zinc-900/10 shrink-0">
                <MapPin className="w-4 h-4 text-cyan-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Where We Work</p>
                <p className="text-sm text-zinc-500">{CONTACT_LOCATION} — serving clients globally</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#030303] p-8 text-white space-y-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <p className="text-sm font-semibold">NDA before anything else</p>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Every discovery call starts with a mutual NDA if you&apos;d like one — your idea and
              business details stay confidential from the first conversation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
