import PageHero from "@/components/common/PageHero";
import TechStack from "@/components/sections/TechStack";
import DevPractices from "@/components/sections/DevPractices";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Tech Stack",
  description:
    "The frontend, backend, database, AI, and DevOps technologies Better Okay uses to build fast, secure, and scalable custom software.",
  alternates: { canonical: "/tech-stack" },
};

export default function TechStackPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tech Stack", path: "/tech-stack" },
        ])}
      />
      <PageHero
        crumb="Tech Stack"
        eyebrow="Battle-Tested Tools"
        title="Modern Stack, Zero Vendor Lock-In"
        description="We pick technologies for long-term maintainability, not resume-driven development. Every choice below has shipped in production."
      />
      <TechStack />
      <DevPractices />
      <CtaBanner />
    </>
  );
}
