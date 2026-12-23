import type { Faq, SiteContent } from "@/content/types";

/** Structured-data helpers. All values come from our own content files. */

export function absoluteUrl(site: SiteContent, path: string): string {
  return new URL(path, site.url).toString();
}

export function breadcrumbJsonLd(site: SiteContent, crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(site, crumb.path),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceJsonLd(
  site: SiteContent,
  service: { name: string; description: string; path: string; category: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.category,
    url: absoluteUrl(site, service.path),
    areaServed: { "@type": "Country", name: site.areaServed.country },
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      url: site.url,
      telephone: site.phone.href.replace("tel:", ""),
    },
  };
}

export function localBusinessJsonLd(site: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone.href.replace("tel:", ""),
    email: site.email,
    foundingDate: String(site.founded),
    areaServed: { "@type": "Country", name: site.areaServed.country },
    ...(site.hours
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: site.hours.days,
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        }
      : {}),
    ...(site.leadership.length
      ? { employee: site.leadership.map((leader) => ({ "@type": "Person", name: leader.name, jobTitle: leader.role })) }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.lines.join(", "),
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: "IN",
    },
    ...(site.social?.length ? { sameAs: site.social.map((profile) => profile.href) } : {}),
  };
}
