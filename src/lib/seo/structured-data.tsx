import type { BusinessSettings } from "@/types/database";
import { getSiteUrl } from "@/lib/seo/metadata";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildLocalBusinessSchema(settings: BusinessSettings) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: settings.business_name,
    url: siteUrl,
    slogan: "Fast Response. Reliable Service. Wherever You Need Us.",
    description:
      "Mobile automotive services and 24/7 roadside assistance across Dubai and Sharjah, United Arab Emirates.",
    ...(settings.official_phone ? { telephone: settings.official_phone } : {}),
    ...(settings.business_email ? { email: settings.business_email } : {}),
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Sharjah" },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "AE",
      addressRegion: "Dubai & Sharjah",
    },
  };
}

export function buildWebsiteSchema(settings: BusinessSettings) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.business_name,
    url: siteUrl,
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
