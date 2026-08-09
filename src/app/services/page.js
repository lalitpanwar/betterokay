import PageHero from "@/components/common/PageHero";
import ServicesDetailed from "@/components/sections/ServicesDetailed";
import EngagementModels from "@/components/sections/EngagementModels";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema, servicesListSchema } from "@/lib/schema";
import { servicesData } from "@/lib/servicesData";

export const metadata = {
  title: "Services",
  description:
    "SaaS product engineering, custom admin dashboards, remote full stack teams, API integrations, LMS platforms, and B2B marketplaces — built by Better Okay.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd data={servicesListSchema(servicesData)} />
      <PageHero
        crumb="Services"
        eyebrow="What We Build"
        title="Custom Software, Scoped Around Your Business Logic"
        description="Six core practices, one senior engineering team. Every project ships with clean code, full documentation, and complete IP ownership."
      />
      <ServicesDetailed />
      <EngagementModels />
      <CtaBanner />
    </>
  );
}
