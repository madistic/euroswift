import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://www.euroswift.ae").replace(
    /\/+$/,
    ""
  );
}

interface BuildPageMetadataParams {
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  locale = "en",
  keywords,
  noIndex = false,
}: BuildPageMetadataParams): Metadata {
  const baseUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const suffix = normalizedPath === "/" ? "" : normalizedPath;

  const enUrl = `${baseUrl}/en${suffix}`;
  const arUrl = `${baseUrl}/ar${suffix}`;
  const canonicalUrl = locale === "ar" ? arUrl : enUrl;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ar: arUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName:
        locale === "ar"
          ? "يوروسويفت – خدمات السيارات المتنقلة"
          : "EUROSWIFT – Auto Services Mobile",
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
  };
}
