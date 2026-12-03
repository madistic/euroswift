import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/metadata";
import { SERVICES_DATA } from "@/lib/services-data";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";

/**
 * XML Sitemap — ONLY public, indexable website URLs in both English (/en) and Arabic (/ar).
 * Never includes /admin, /login, /api, or private routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const staticPublicPaths = [
    "/",
    "/about",
    "/services",
    "/battery-solutions",
    "/coverage/dubai",
    "/coverage/sharjah",
    "/how-it-works",
    "/contact",
    "/request-assistance",
  ];

  const servicePaths = SERVICES_DATA.map((s) => `/services/${s.slug}`);
  const allPaths = [...staticPublicPaths, ...servicePaths];

  return SUPPORTED_LOCALES.flatMap((locale) =>
    allPaths.map((path) => {
      const suffix = path === "/" ? "" : path;
      return {
        url: `${baseUrl}/${locale}${suffix}`,
        lastModified,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1.0 : 0.8,
        alternates: {
          languages: {
            en: `${baseUrl}/en${suffix}`,
            ar: `${baseUrl}/ar${suffix}`,
          },
        },
      };
    })
  );
}
