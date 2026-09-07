import PageHero from "@/components/common/PageHero";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Terms of Service",
  description: "The terms that govern engagements and use of the Better Okay website.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "1. Engagements",
    body: "These Terms are between you and Better Okay Technology Private Limited (\"Better Okay\", \"we\", \"us\"). Project scope, timelines, deliverables, and pricing for any engagement are defined in a separate written proposal or Statement of Work (SOW) agreed upon before work begins. These Terms govern general use of this website and do not replace a signed project agreement.",
  },
  {
    title: "2. Intellectual Property",
    body: "Unless otherwise agreed in writing, all source code, designs, and deliverables produced during a paid engagement are transferred to the client upon final payment. Better Okay retains no ownership claim over client-specific business logic, branding, or data.",
  },
  {
    title: "3. Confidentiality",
    body: "Both parties agree to keep confidential any proprietary or sensitive information shared during an engagement, formalized through a mutual NDA where requested.",
  },
  {
    title: "4. Payments",
    body: "Payment terms, milestones, and cancellation conditions are specified in the project's SOW. Late payments may pause active sprint work until resolved.",
  },
  {
    title: "5. Limitation of Liability",
    body: "Better Okay delivers software to the specifications agreed in the SOW and follows industry-standard QA practices. We are not liable for indirect or consequential damages arising from use of delivered software beyond the agreed scope.",
  },
  {
    title: "6. Website Use",
    body: "Content on this website is provided for informational purposes. Case studies and figures illustrate representative outcomes and are not guarantees of results for future engagements.",
  },
  {
    title: "7. Contact",
    body: "Questions about these Terms can be sent to teambetterokay@gmail.com.",
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <PageHero
        crumb="Terms of Service"
        title="Terms of Service"
        description="Last updated August 2026. These terms govern use of this website and our general engagement policies."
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
