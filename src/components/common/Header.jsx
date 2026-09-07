"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  ArrowRight,
  Layers,
  Code2,
  Workflow,
  Newspaper,
  Users,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL, socialLinks } from "@/lib/contactData";

const navLinks = [
  { label: "Services", href: "/services", icon: Layers },
  { label: "Tech Stack", href: "/tech-stack", icon: Code2 },
  { label: "Process", href: "/process", icon: Workflow },
  { label: "About", href: "/about", icon: Users },
  { label: "Blog", href: "/blog", icon: Newspaper },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const lastScrollY = useRef(0);
  const upScrollAccum = useRef(0);

  // Close the mobile sheet whenever the route changes — Header lives in the
  // root layout and never unmounts on navigation, so this can't rely on an
  // unmount to reset state. Adjusted during render rather than in an effect,
  // per React's guidance for state that depends on a changed prop.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    // Reveal only after a real, continuous upward scroll of this many px —
    // filters out momentum/trackpad jitter that otherwise flashes the header
    // on every tiny direction reversal.
    const SHOW_AFTER_UP_PX = 72;
    const TOP_OFFSET = 100;
    // Past this depth, keep the header permanently sticky (visible) instead
    // of hiding on scroll-down, so navigation stays reachable deep on a page.
    const ALWAYS_STICKY_AFTER_PX = 800;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 40);

      const delta = currentY - lastScrollY.current;

      if (currentY <= TOP_OFFSET) {
        setIsHidden(false);
        upScrollAccum.current = 0;
      } else if (currentY >= ALWAYS_STICKY_AFTER_PX) {
        setIsHidden(false);
        upScrollAccum.current = 0;
      } else if (delta > 0) {
        upScrollAccum.current = 0;
        setIsHidden(true);
      } else if (delta < 0) {
        upScrollAccum.current += -delta;
        if (upScrollAccum.current >= SHOW_AFTER_UP_PX) {
          setIsHidden(false);
        }
      }

      lastScrollY.current = currentY;
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-all duration-300 border-b",
        isHidden ? "-translate-y-full" : "translate-y-0",
        isScrolled
          ? "bg-white border-zinc-200 shadow-sm"
          : "bg-[#030303]/60 border-white/5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* 1. Logo (Next Link) */}
        <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer">
          {/* eslint-disable-next-line @next/next/no-img-element -- small brand asset, no optimization needed */}
          <img
            src={isScrolled ? "/logos/betterokay-logo-original.png" : "/logos/betterokay-logo-white.png"}
            alt="Better Okay"
            width={154}
            height={32}
            className="h-7 w-auto"
          />
        </Link>

        {/* 2. Center Links (Desktop - Routing to Internal Pages) */}
        <nav
          className={cn(
            "hidden md:flex items-center gap-8 text-sm font-medium transition-colors duration-300",
            isScrolled ? "text-zinc-600" : "text-zinc-400"
          )}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative transition-colors duration-200",
                isActive(link.href)
                  ? isScrolled ? "text-zinc-900" : "text-white"
                  : isScrolled ? "hover:text-zinc-900" : "hover:text-white"
              )}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-purple-500" />
              )}
            </Link>
          ))}
        </nav>

        {/* 3. Right Side Call-To-Action */}
        <div className="hidden md:flex items-center">
          <Button
            asChild
            className="group gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-md font-medium text-sm px-5 py-5 transition-all duration-300"
          >
            <Link href="/contact">
              Contact Us
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* 4. Mobile Menu Button (shadcn/ui Sheet Trigger) */}
        <div className="md:hidden flex items-center">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "transition-colors duration-300",
                  isScrolled ? "text-zinc-600 hover:text-zinc-900" : "text-zinc-400 hover:text-white"
                )}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>

            {/* Slide-out Menu Canvas */}
            <SheetContent side="right" className="bg-[#030303] border-zinc-900 text-white w-[300px] flex flex-col">
              <div className="mb-4 pt-4 px-4">
                <SheetTitle className="text-left">
                  {/* eslint-disable-next-line @next/next/no-img-element -- small brand asset, no optimization needed */}
                  <img
                    src="/logos/betterokay-logo-white.png"
                    alt="Better Okay"
                    width={154}
                    height={32}
                    className="h-7 w-auto"
                  />
                </SheetTitle>
              </div>

              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center gap-3 text-base font-medium transition-colors py-3 border-b border-zinc-900",
                        active ? "text-white" : "text-zinc-400 hover:text-white"
                      )}
                    >
                      <Icon className={cn("w-4 h-4 shrink-0", active ? "text-purple-500" : "text-zinc-600")} />
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="px-4 mt-2">
                <Button
                  asChild
                  className="group w-full gap-1.5 bg-white text-black hover:bg-zinc-200 rounded-md font-medium py-6 justify-center"
                >
                  <Link href="/contact">
                    Contact Us
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </Button>
              </div>

              {/* Quick contact footer, mirrors the site footer's brand touch */}
              <div className="mt-auto px-4 pb-6 pt-4 border-t border-zinc-900 space-y-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-purple-500" />
                  {CONTACT_EMAIL}
                </a>
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ logo, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-1.5 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- local vector SVG, no image optimization needed */}
                      <img src={logo} alt="" width={14} height={14} className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}
