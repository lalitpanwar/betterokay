import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] bg-[#030303] text-white flex flex-col justify-center items-center px-4 overflow-hidden pt-20">
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[500px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-lg mx-auto text-center z-10 space-y-6">
        <div className="inline-flex p-4 bg-white/5 border border-white/10 rounded-2xl">
          <Compass className="w-8 h-8 text-purple-400" />
        </div>
        <p className="font-mono text-sm text-zinc-500">Error 404</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-zinc-400 font-normal leading-relaxed">
          The page you&apos;re looking for may have been moved or never existed. Let&apos;s get
          you back on track.
        </p>
        <Button
          asChild
          className="group gap-2 bg-white text-black hover:bg-zinc-200 rounded-md font-medium px-6 py-6 transition-all duration-300"
        >
          <Link href="/">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Homepage
          </Link>
        </Button>
      </div>
    </section>
  );
}
