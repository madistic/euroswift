import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/metadata";
import { SERVICES_DATA } from "@/lib/services-data";

/**
 * XML Sitemap — ONLY public, indexable website URLs.
 * Never includes /admin, /login, /api, or private routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const staticPublicRoutes = [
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

  const serviceRoutes = SERVICES_DATA.map((s) => `/services/${s.slug}`);

  return [...staticPublicRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
