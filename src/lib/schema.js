import { siteUrl, siteName, legalName } from "./site";
import { CONTACT_EMAIL, CONTACT_PHONE_HREF, socialLinks } from "./contactData";

const STREET_ADDRESS = "105, 9A/1, Vishnu Mandir Marg, Channa Market, Block 9A, WEA";

// Central place for structured data (JSON-LD) builders used across the site.
// Each function returns a plain schema.org object — render it with <JsonLd data={...} />.

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    legalName,
    url: siteUrl,
    logo: `${siteUrl}/logos/betterokay-symbol.png`,
    description:
      "Custom software development studio building web applications, internal tools, and digital platforms for founders and enterprises worldwide.",
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_HREF,
    address: {
      "@type": "PostalAddress",
      streetAddress: STREET_ADDRESS,
      addressLocality: "Karol Bagh, New Delhi",
      addressRegion: "Delhi",
      postalCode: "110005",
      addressCountry: "IN",
    },
    sameAs: socialLinks.map((social) => social.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#service`,
    name: siteName,
    url: siteUrl,
    description:
      "Custom software development agency offering SaaS product engineering, admin dashboards, remote full stack teams, API integrations, LMS platforms, and B2B marketplaces.",
    areaServed: "Worldwide",
    priceRange: "$$",
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function servicesListSchema(services) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: { "@id": `${siteUrl}/#organization` },
        url: `${siteUrl}/services#${service.slug}`,
      },
    })),
  };
}

export function articleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.authorName || siteName,
    },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };
}
