import PageHero from "@/components/common/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import ContactFAQ from "@/components/sections/ContactFAQ";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/faqData";

export const metadata = {
  title: "Contact",
  description:
    "Start a project with Better Okay. Tell us what you're building and we'll respond within 24 hours to schedule a free discovery call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        crumb="Contact"
        eyebrow="Let's Talk"
        title="Tell Us What You're Building"
        description="Fill out the form or email us directly. We reply within one business day with next steps."
      />
      <ContactForm />
      <ContactFAQ />
    </>
  );
}
