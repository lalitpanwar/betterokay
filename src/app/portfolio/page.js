import PageHero from "@/components/common/PageHero";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Our Work",
  description:
    "Case studies from Better Okay — SaaS dashboards, LMS platforms, B2B marketplaces, ERPs, and API integrations shipped for founders and enterprise teams.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/portfolio" },
        ])}
      />
      <PageHero
        crumb="Our Work"
        eyebrow="Proven Results"
        title="Software Shipped, Businesses Impacted"
        description="A sample of the products we've engineered end-to-end — from first sprint to production handover."
      />
      <PortfolioGrid />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
