import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_LOCATION,
  CONTACT_TAGLINE,
  CONTACT_ADDRESS_LINES,
  socialLinks,
} from "@/lib/contactData";
import { hireData } from "@/lib/hireData";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "SaaS Product Engineering", href: "/services#saas" },
    { label: "Admin Dashboards & ERPs", href: "/services#dashboards" },
    { label: "Remote Full Stack Teams", href: "/services#team" },
    { label: "API Development", href: "/services#api" },
    { label: "LMS Platforms", href: "/services#lms" },
    { label: "B2B Marketplaces", href: "/services#marketplace" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Tech Stack", href: "/tech-stack" },
    { label: "FAQs", href: "/contact#faq" },
  ],
  "Hire Developers": hireData.map((entry) => ({
    label: entry.name,
    href: `/hire/${entry.slug}`,
  })),
};

export default function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-zinc-900 text-zinc-400 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-purple-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-8 pb-16 border-b border-zinc-900">
          {/* Brand column */}
          <div className="space-y-6 max-w-sm">
            <Link href="/" className="inline-flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- small brand asset, no optimization needed */}
              <img
                src="/logos/betterokay-logo-white.png"
                alt="Better Okay"
                width={154}
                height={32}
                className="h-7 w-auto"
              />
            </Link>

            <div className="space-y-3">
              <p className="text-lg font-bold tracking-tight text-purple-400">
                # {CONTACT_TAGLINE}
              </p>
              <p className="text-sm font-normal leading-relaxed text-zinc-500">
                Better Okay is a custom software studio. We design and build web applications
                and digital platforms — whatever your business needs — for founders and
                enterprises worldwide. NDA-first, remote-native, shipped in weeks.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ logo, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- local vector SVG, no image optimization needed */}
                  <img src={logo} alt="" width={16} height={16} className="w-4 h-4" />
                </Link>
              ))}
            </div>

            <div className="pt-2 space-y-2">
              <p className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                <span aria-hidden="true">🇮🇳</span>
                HQ India
              </p>
              <div className="text-sm text-zinc-500 leading-relaxed">
                {CONTACT_ADDRESS_LINES.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <a
                href={`tel:${CONTACT_PHONE_HREF}`}
                className="inline-block text-sm text-zinc-500 hover:text-white transition-colors"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-200 mb-5">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip + CTA */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-10 border-b border-zinc-900">
          <div className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-3 text-sm">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-purple-500" />
              {CONTACT_EMAIL}
            </a>
            <span className="flex items-center gap-2 text-zinc-400">
              <MapPin className="w-4 h-4 text-purple-500" />
              {CONTACT_LOCATION} &mdash; Serving clients globally
            </span>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-5 py-2.5 rounded-md transition-all"
          >
            Start a Project
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-zinc-600">
          <p>&copy; {new Date().getFullYear()} Better Okay Technology Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-zinc-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
