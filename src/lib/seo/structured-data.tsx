import type { BusinessSettings } from "@/types/database";
import type { Locale } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/seo/metadata";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildLocalBusinessSchema(
  settings: BusinessSettings,
  locale: Locale = "en"
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name:
      locale === "ar"
        ? "يوروسويفت – خدمات السيارات المتنقلة"
        : settings.business_name,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    slogan:
      locale === "ar"
        ? "استجابة سريعة. خدمة موثوقة. أينما كنتم."
        : "Fast Response. Reliable Service. Wherever You Need Us.",
    description:
      locale === "ar"
        ? "خدمات المساعدة على الطريق المتنقلة وتبديل بطاريات السيارات على مدار الساعة في دبي والشارقة، الإمارات العربية المتحدة."
        : "Mobile automotive services and 24/7 roadside assistance across Dubai and Sharjah, United Arab Emirates.",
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

export function buildWebsiteSchema(
  settings: BusinessSettings,
  locale: Locale = "en"
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name:
      locale === "ar"
        ? "يوروسويفت – خدمات السيارات المتنقلة"
        : settings.business_name,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
  locale: Locale = "en"
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}/${locale}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
