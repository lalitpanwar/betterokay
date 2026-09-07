"use client";
import React from "react";
import Link from "next/link";
import { Code2, Server, Database, Cloud, BrainCircuit, Smartphone, ExternalLink } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

// Real, official brand marks (self-hosted SVGs from public/logos) — no emoji placeholders.
const techData = {
  "front-end": {
    label: "Front-End",
    icon: <Code2 className="w-4 h-4" />,
    items: [
      { name: "ReactJS", logo: "/logos/react.svg", url: "https://react.dev" },
      { name: "Next.js", logo: "/logos/nextdotjs.svg", url: "https://nextjs.org" },
      { name: "TypeScript", logo: "/logos/typescript.svg", url: "https://www.typescriptlang.org" },
      { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg", url: "https://tailwindcss.com" },
      { name: "JavaScript", logo: "/logos/javascript.svg", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
      { name: "HTML5", logo: "/logos/html5.svg", url: "https://developer.mozilla.org/docs/Web/HTML" },
      { name: "Material UI", logo: "/logos/mui.svg", url: "https://mui.com" },
      { name: "Bootstrap", logo: "/logos/bootstrap.svg", url: "https://getbootstrap.com" },
    ]
  },
  "mobile-pwa": {
    label: "Mobile & PWA",
    icon: <Smartphone className="w-4 h-4" />,
    items: [
      { name: "React Native", logo: "/logos/react.svg", url: "https://reactnative.dev" },
      { name: "Expo", logo: "/logos/expo.svg", url: "https://expo.dev" },
      { name: "Progressive Web Apps", logo: "/logos/pwa.svg", url: "https://web.dev/explore/progressive-web-apps" },
    ]
  },
  "back-end": {
    label: "Back-End",
    icon: <Server className="w-4 h-4" />,
    items: [
      { name: "Node.js", logo: "/logos/nodedotjs.svg", url: "https://nodejs.org" },
      { name: "Express.js", logo: "/logos/express.svg", url: "https://expressjs.com" },
      { name: "GraphQL", logo: "/logos/graphql.svg", url: "https://graphql.org" },
      { name: "Prisma ORM", logo: "/logos/prisma.svg", url: "https://www.prisma.io" },
    ]
  },
  "ai": {
    label: "Artificial Intelligence",
    icon: <BrainCircuit className="w-4 h-4" />,
    items: [
      { name: "Hugging Face", logo: "/logos/huggingface.svg", url: "https://huggingface.co" },
      { name: "LangChain", logo: "/logos/langchain.svg", url: "https://www.langchain.com" },
      { name: "Ollama", logo: "/logos/ollama.svg", url: "https://ollama.com" },
    ]
  },
  "databases": {
    label: "Databases",
    icon: <Database className="w-4 h-4" />,
    items: [
      { name: "PostgreSQL", logo: "/logos/postgresql.svg", url: "https://www.postgresql.org" },
      { name: "MongoDB", logo: "/logos/mongodb.svg", url: "https://www.mongodb.com" },
      { name: "Redis", logo: "/logos/redis.svg", url: "https://redis.io" },
    ]
  },
  "cloud-devops": {
    label: "Cloud & DevOps",
    icon: <Cloud className="w-4 h-4" />,
    items: [
      { name: "Vercel", logo: "/logos/vercel.svg", url: "https://vercel.com" },
      { name: "Google Cloud", logo: "/logos/googlecloud.svg", url: "https://cloud.google.com" },
      { name: "Docker", logo: "/logos/docker.svg", url: "https://www.docker.com" },
      { name: "GitHub Actions", logo: "/logos/githubactions.svg", url: "https://github.com/features/actions" },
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
          <TabsList className="flex w-full justify-center gap-2 bg-transparent h-auto p-0 rounded-none overflow-x-auto scrollbar-none mb-12 border-b border-zinc-200">
            {Object.keys(techData).map((tabKey) => (
              <TabsTrigger
                key={tabKey}
                value={tabKey}
                className="flex items-center gap-2 px-3 pb-4 text-sm font-medium tracking-wide bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-b-purple-500 data-[state=active]:text-zinc-900 data-[state=active]:bg-transparent shadow-none transition-all cursor-pointer"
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

                  const CardUI = (
                    <Card className="border-zinc-200/80 hover:border-zinc-300 shadow-none hover:shadow-sm transition-all group cursor-pointer rounded-xl overflow-hidden h-full">
                      <CardContent className="flex flex-col items-center justify-center text-center px-4 py-6 h-44">

                        {/* Real brand logo (self-hosted SVG, no runtime fetch) */}
                        {/* eslint-disable-next-line @next/next/no-img-element -- local vector SVG, no image optimization needed */}
                        <img
                          src={tech.logo}
                          alt={`${tech.name} logo`}
                          width={56}
                          height={56}
                          loading="lazy"
                          className="w-14 h-14 mb-4 object-contain grayscale-15 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-200"
                        />

                        {/* Tech Name with Link check */}
                        <div className="flex items-center justify-center gap-1 text-sm font-medium text-zinc-600 group-hover:text-zinc-900 transition-colors text-center">
                          <span>{tech.name}</span>
                          {tech.url && (
                            <ExternalLink className="w-3 h-3 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          )}
                        </div>

                      </CardContent>
                    </Card>
                  );

                  return tech.url ? (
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
