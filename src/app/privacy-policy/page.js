import PageHero from "@/components/common/PageHero";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Privacy Policy",
  description: "How Better Okay collects, uses, and protects your information.",
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit our contact form or email us directly, we collect the information you provide — such as your name, email address, company, and project details. We do not collect this information through automated tracking beyond standard, privacy-respecting website analytics.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use the information you share solely to respond to your inquiry, scope potential engagements, and communicate about an active project. We do not sell, rent, or share your information with third parties for marketing purposes.",
  },
  {
    title: "3. Confidentiality & NDAs",
    body: "Any project details, source code, or business information shared with us during an engagement is treated as confidential and, where requested, covered by a signed Non-Disclosure Agreement (NDA) before detailed discussion begins.",
  },
  {
    title: "4. Data Retention",
    body: "We retain inquiry and project information only for as long as necessary to deliver our services or as required by law. You may request deletion of your data at any time by contacting us.",
  },
  {
    title: "5. Cookies",
    body: "This website may use minimal, essential cookies required for basic functionality. We do not use third-party advertising trackers.",
  },
  {
    title: "6. Contact",
    body: "Questions about this policy can be sent to teambetterokay@gmail.com.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <PageHero
        crumb="Privacy Policy"
        title="Privacy Policy"
        description="Last updated August 2026. This page outlines how Better Okay handles information shared with us."
      />
      <section className="bg-white py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-10">
          {sections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h2 className="text-xl font-bold text-zinc-900 tracking-tight">{section.title}</h2>
              <p className="text-zinc-600 font-normal leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
