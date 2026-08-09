import PageHero from "@/components/common/PageHero";
import AboutStory from "@/components/sections/AboutStory";
import AboutValues from "@/components/sections/AboutValues";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "About Us",
  description:
    "Meet Better Okay — a remote-first software studio building SaaS platforms, dashboards, and LMS products for founders and enterprise teams worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        crumb="About"
        eyebrow="Who We Are"
        title="Engineers First. Agency Second."
        description="A small, senior team of product engineers who ship custom software fast, communicate constantly, and hand over code you actually own."
      />
      <AboutStory />
      <AboutValues />
      <CtaBanner />
    </>
  );
}
