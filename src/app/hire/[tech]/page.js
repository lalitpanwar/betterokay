import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import HireDeveloperContent from "@/components/sections/HireDeveloperContent";
import EngagementModels from "@/components/sections/EngagementModels";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema } from "@/lib/schema";
import { hireData, getHireEntry } from "@/lib/hireData";

export async function generateStaticParams() {
  return hireData.map((entry) => ({ tech: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { tech } = await params;
  const entry = getHireEntry(tech);
  if (!entry) return {};

  return {
    title: `Hire ${entry.name} Developers`,
    description: `Work directly with a senior ${entry.name} developer at Better Okay — 7+ years hands-on experience, NDA-protected, no recruiters in between. Best for ${entry.idealFor}.`,
    alternates: { canonical: `/hire/${entry.slug}` },
  };
}

export default async function HireDeveloperPage({ params }) {
  const { tech } = await params;
  const entry = getHireEntry(tech);

  if (!entry) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: `Hire ${entry.name} Developers`, path: `/hire/${entry.slug}` },
        ])}
      />
      <PageHero
        crumb={`Hire ${entry.name} Developers`}
        eyebrow="Remote Full Stack Teams"
        title={`Hire ${entry.name} Developers`}
        description={`Work directly with a senior ${entry.name} developer — 7+ years hands-on experience, no recruiters or bench in between. NDA-protected from the first call. Best for ${entry.idealFor}.`}
        logo={entry.logo}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="group gap-2 bg-white text-black hover:bg-zinc-200 text-base py-6 px-6 rounded-md font-medium w-full sm:w-auto transition-all duration-300"
          >
            <Link href="/contact#contact-form">
              <Calendar className="w-5 h-5" />
              Schedule a Free 15-Min Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </PageHero>

      <HireDeveloperContent entry={entry} />
      <EngagementModels />
      <CtaBanner
        title={`Ready to hire a ${entry.name} developer?`}
        description="Book a free 15-minute call. Tell us what you need — we'll get back to you within 24 hours to talk through the details."
      />
    </>
  );
}
