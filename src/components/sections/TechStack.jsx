"use client";
import React from "react";
// Next.js Link Component import kiya dynamic routing ke liye
import Link from "next/link"; 
import { Code2, Server, Database, Cloud, BrainCircuit, Smartphone, ExternalLink } from "lucide-react";
// shadcn ke official components
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

const techData = {
  "front-end": {
    label: "Front-End",
    icon: <Code2 className="w-4 h-4" />,
    items: [
      { name: "ReactJS", icon: "⚛️", hasLink: true, url: "https://react.dev" },
      { name: "Next.js", icon: "▲", hasLink: true, url: "https://nextjs.org" },
      { name: "TypeScript", icon: "📜", hasLink: false },
      { name: "Tailwind CSS", icon: "🌊", hasLink: true, url: "https://tailwindcss.com" },
      { name: "JavaScript", icon: "🟨", hasLink: false },
      { name: "HTML5", icon: "🔥", hasLink: false },
    ]
  },
  // 💥 NEW ADDITION: Mobile & PWA Tab completely added with official URLs
  "mobile-pwa": {
    label: "Mobile & PWA",
    icon: <Smartphone className="w-4 h-4" />,
    items: [
      { name: "Next-PWA", icon: "📱", hasLink: true, url: "https://github.com/shadowwalker/next-pwa" },
      { name: "React Native", icon: "⚛️", hasLink: true, url: "https://reactnative.dev" },
      { name: "Expo", icon: "🚀", hasLink: false },
      { name: "Workbox", icon: "⚙️", hasLink: false },
      { name: "Web Manifests", icon: "📋", hasLink: false },
    ]
  },
  "back-end": {
    label: "Back-End",
    icon: <Server className="w-4 h-4" />,
    items: [
      { name: "Node.js", icon: "🟢", hasLink: true, url: "https://nodejs.org" },
      { name: "Express.js", icon: "🚂", hasLink: false },
      { name: "GraphQL", icon: "⬢", hasLink: true, url: "https://graphql.org" },
      { name: "Prisma ORM", icon: "◭", hasLink: false },
    ]
  },
  "ai": {
    label: "Artificial Intelligence",
    icon: <BrainCircuit className="w-4 h-4" />,
    items: [
      { name: "Custom LLMs", icon: "🧠", hasLink: false },
      { name: "OpenAI API", icon: "🤖", hasLink: true, url: "https://openai.com" },
      { name: "LangChain", icon: "🦜", hasLink: false },
    ]
  },
  "databases": {
    label: "Databases",
    icon: <Database className="w-4 h-4" />,
    items: [
      { name: "PostgreSQL", icon: "🐘", hasLink: true, url: "https://www.postgresql.org" },
      { name: "MongoDB", icon: "🍃", hasLink: false },
      { name: "Redis", icon: "🟥", hasLink: false },
    ]
  },
  "cloud-devops": {
    label: "Cloud & DevOps",
    icon: <Cloud className="w-4 h-4" />,
    items: [
      { name: "AWS S3 / Lambda", icon: "☁️", hasLink: false },
      { name: "Docker", icon: "🐳", hasLink: false },
      { name: "GitHub Actions", icon: "🐙", hasLink: false },
    ]
  }
};

export default function TechStack() {
  return (
    <section id="techstack" className="bg-white py-28 px-4 relative overflow-hidden border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">Technology Stack</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 max-w-3xl leading-[1.15]">
            Technologies and Platforms We Work With
          </h2>
        </div>

        {/* shadcn Tabs Root Component */}
        <Tabs defaultValue="front-end" className="w-full">
          
          {/* shadcn TabsList with Horizontal scroll logic */}
          <TabsList className="flex w-full justify-start gap-2 bg-transparent h-auto p-0 rounded-none overflow-x-auto scrollbar-none mb-12 border-b border-zinc-200">
            {Object.keys(techData).map((tabKey) => (
              <TabsTrigger
                key={tabKey}
                value={tabKey}
                className="flex items-center gap-2 px-3 pb-4 text-sm font-medium tracking-wide bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-b-orange-500 data-[state=active]:text-zinc-900 data-[state=active]:bg-transparent shadow-none transition-all cursor-pointer"
              >
                {techData[tabKey].icon}
                <span>{techData[tabKey].label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* shadcn TabsContent Loop */}
          {Object.keys(techData).map((tabKey) => (
            <TabsContent key={tabKey} value={tabKey} className="mt-0 focus-visible:outline-none">
              
              {/* Dynamic Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {techData[tabKey].items.map((tech, idx) => {
                  
                  {/* shadcn Card standard markup structure saved in a helper variable */}
                  const CardUI = (
                    <Card className="border-zinc-200/80 hover:border-zinc-300 shadow-none hover:shadow-sm transition-all group cursor-pointer rounded-xl overflow-hidden h-full">
                      <CardContent className="flex flex-col items-center justify-center px-4 py-6 h-36">
                        
                        {/* Tech Icon/Emoji placeholder */}
                        <span className="text-4xl mb-3 group-hover:scale-105 transition-transform duration-200">
                          {tech.icon}
                        </span>
                        
                        {/* Tech Name with Link check */}
                        <div className="flex items-center gap-1 text-sm font-medium text-zinc-600 group-hover:text-zinc-900 transition-colors">
                          <span>{tech.name}</span>
                          {tech.hasLink && (
                            <ExternalLink className="w-3 h-3 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </div>

                      </CardContent>
                    </Card>
                  );

                  {/* 💥 CONDITIONAL ROUTING: Checks if the technology has external link target */}
                  return tech.hasLink && tech.url ? (
                    <Link key={idx} href={tech.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {CardUI}
                    </Link>
                  ) : (
                    <div key={idx} className="block h-full">
                      {CardUI}
                    </div>
                  );
                })}
              </div>

            </TabsContent>
          ))}
        </Tabs>

      </div>
    </section>
  );
}