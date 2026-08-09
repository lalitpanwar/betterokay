"use client";
import React from "react";
import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
// shadcn sheet components import kiye mobile menu ke liye
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

export default function Header() {
  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/portfolio" },
    { label: "Tech Stack", href: "/tech-stack" },
    { label: "Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#030303]/60 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* 1. Logo (Next Link) */}
        <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer">
          {/* eslint-disable-next-line @next/next/no-img-element -- small brand asset, no optimization needed */}
          <img
            src="/logos/betterokay-logo-white.png"
            alt="Better Okay"
            width={154}
            height={32}
            className="h-7 w-auto"
          />
        </Link>

        {/* 2. Center Links (Desktop - Routing to Internal Pages) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              href={link.href} 
              className="hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 3. Right Side Call-To-Action */}
        <div className="hidden md:flex items-center">
          <Button
            asChild
            className="group gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-xl font-medium text-sm px-5 py-5 transition-all duration-300"
          >
            <Link href="/contact">
              Book a Zoom Call
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* 4. Mobile Menu Button (shadcn/ui Sheet Trigger) */}
        <div className="md:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            
            {/* Slide-out Menu Canvas */}
            <SheetContent side="right" className="bg-[#030303] border-zinc-900 text-white w-[300px]">
              <div className="mb-4 pt-4">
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
              <nav className="flex flex-col gap-6 mt-8">
                {navLinks.map((link, index) => (
                  <Link 
                    key={index} 
                    href={link.href} 
                    className="text-zinc-400 hover:text-white text-lg font-medium transition-colors py-1 border-b border-zinc-900"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  asChild
                  className="w-full bg-white text-black hover:bg-zinc-200 rounded-xl font-medium py-6 mt-4 justify-center"
                >
                  <Link href="/contact">Book a Zoom Call</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}