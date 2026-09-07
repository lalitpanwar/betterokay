"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck, ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_ADDRESS_SINGLE_LINE,
} from "@/lib/contactData";

const emptyForm = { message: "", name: "", company: "", email: "", phone: "", requestNda: false };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.requestNda && !form.message.trim()) nextErrors.message = "Tell us a bit about your project.";
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Please enter a valid email.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm(emptyForm);
    } catch (err) {
      setStatus("error");
      setServerError(err.message || "Couldn't send your message. Please try emailing us directly.");
    }
  };

  return (
    <section id="contact-form" className="bg-slate-50 py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="order-1 space-y-6 bg-white border border-zinc-200 shadow-xl shadow-zinc-900/5 rounded-3xl p-6 md:p-10"
        >
          <div className="-mx-6 md:-mx-10 -mt-6 md:-mt-10 px-6 md:px-10 py-6 md:py-8 bg-slate-50 rounded-t-3xl border-b border-zinc-100">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900">
              Let&apos;s discuss your ideas
            </h3>
            <p className="text-sm text-zinc-500 mt-1">
              NDA-first, remote-native — we reply within 24 hours.
            </p>
          </div>

          {status === "success" ? (
            <div className="flex flex-col items-center text-center gap-4 py-10">
              <div className="p-3 bg-emerald-50 rounded-full">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-zinc-900">Message sent</h4>
                <p className="text-sm text-zinc-500 max-w-sm">
                  Thanks — we&apos;ll get back to you at your email within 24 hours.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setStatus("idle")}
                className="group gap-2 rounded-md font-medium"
              >
                <RotateCcw className="w-4 h-4 group-hover:-rotate-45 transition-transform" />
                Send another message
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="message">
                  Your Project {form.requestNda && <span className="text-zinc-400 font-normal">(optional)</span>}
                </Label>
                <Textarea
                  id="message"
                  rows={8}
                  placeholder={
                    form.requestNda
                      ? "Anything you can share now — happy to send the NDA first either way."
                      : "What are you building? Tell us a bit about the idea, no detail too rough."
                  }
                  value={form.message}
                  onChange={update("message")}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
              </div>

              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="requestNda"
                  checked={form.requestNda}
                  onCheckedChange={(checked) => setForm((f) => ({ ...f, requestNda: checked === true }))}
                  className="mt-0.5"
                />
                <Label htmlFor="requestNda" className="font-normal text-zinc-600 leading-snug">
                  Send me a signed NDA copy before I share full project details
                </Label>
              </div>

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
                  <Label htmlFor="company">Company (optional)</Label>
                  <Input
                    id="company"
                    placeholder="Acme Inc."
                    value={form.company}
                    onChange={update("company")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 555 000 0000"
                    value={form.phone}
                    onChange={update("phone")}
                  />
                </div>
              </div>

              {status === "error" && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-4 py-3">
                  {serverError} You can also email us directly at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "submitting"}
                className="group gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-base py-6 px-6 rounded-md font-medium w-full sm:w-auto transition-all duration-300 disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    {form.requestNda ? "Request NDA" : "Send Project Inquiry"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
              <p className="text-xs text-zinc-400">
                We reply from {CONTACT_EMAIL} — no spam, no auto-sequences.
              </p>
            </>
          )}
        </form>

        {/* Sidebar */}
        <div className="order-2 space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-50 rounded-md ring-1 ring-zinc-900/10 shrink-0">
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
              <div className="p-2.5 bg-slate-50 rounded-md ring-1 ring-zinc-900/10 shrink-0">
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
              <div className="p-2.5 bg-slate-50 rounded-md ring-1 ring-zinc-900/10 shrink-0">
                <Clock className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Response Time</p>
                <p className="text-sm text-zinc-500">Within 24 hours, Mon–Fri</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-slate-50 rounded-md ring-1 ring-zinc-900/10 shrink-0">
                <MapPin className="w-4 h-4 text-cyan-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Our Office</p>
                <p className="text-sm text-zinc-500">{CONTACT_ADDRESS_SINGLE_LINE}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#030303] p-8 text-white space-y-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <p className="text-sm font-semibold">NDA before anything else</p>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed">
              Every discovery call starts with a mutual NDA if you&apos;d like one — your idea and
              business details stay confidential from the first conversation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
