import PageHero from "@/components/common/PageHero";
import Process from "@/components/sections/Process";
import SprintCadence from "@/components/sections/SprintCadence";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Our Process",
  description:
    "From discovery to production handover — how Better Okay runs sprint-based, transparent software engagements from day one.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />
      <PageHero
        crumb="Process"
        eyebrow="How We Work"
        title="A Blueprint Built for Predictable Delivery"
        description="No black-box development. You see the roadmap, the sprint board, and working software every step of the way."
      />
      <Process />
      <SprintCadence />
      <CtaBanner />
    </>
  );
}
