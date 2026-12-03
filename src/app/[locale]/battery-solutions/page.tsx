import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck, BatteryCharging } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getActiveBatteryBrands,
  getPublicBusinessSettings,
} from "@/lib/public-settings";
import { BatteryEnquiryForm } from "@/components/public/BatteryEnquiryForm";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { isValidLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const t = getDictionary(activeLocale).batteryPage;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "/battery-solutions",
  });
}

export default async function BatterySolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.batteryPage;
  const [brands, settings] = await Promise.all([
    getActiveBatteryBrands(),
    getPublicBusinessSettings(),
  ]);

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.batterySolutions, path: "/battery-solutions" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[{ label: dict.nav.batterySolutions }]}
        />

        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            {t.label}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            {t.heading}
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/90 leading-relaxed">
            {t.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {t.techs.map((tech, idx) => (
            <div key={tech.code} className="card-brand p-6">
              <span
                className={`inline-block rounded-sm px-2.5 py-1 text-xs font-bold mb-3 ${
                  idx === 0
                    ? "bg-[#0072C6]/10 border border-[#0072C6]/20 text-[#0072C6]"
                    : idx === 1
                      ? "bg-[#FF8000]/15 border border-[#FF8000]/30 text-[#0B2046]"
                      : "bg-[#0B2046]/10 border border-[#0B2046]/20 text-[#0B2046]"
                }`}
              >
                {tech.code}
              </span>
              <h2 className="text-lg font-bold text-[#0B2046] mb-2">
                {tech.title}
              </h2>
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-3">
                {tech.desc}
              </p>
              <p className="text-xs text-[#8A95A5]">
                <strong className="text-[#0B2046]">{t.bestFor}</strong>{" "}
                {tech.suited}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          <div className="card-brand bg-[#F4F6F9] p-6">
            <div className="flex items-center gap-2 mb-3">
              <BatteryCharging className="h-5 w-5 text-[#0072C6]" />
              <h2 className="text-base font-bold text-[#0B2046]">
                {t.brandsTitle}
              </h2>
            </div>
            {brands.length > 0 ? (
              <ul className="space-y-2 text-sm text-[#0B2046]">
                {brands.map((brand) => (
                  <li key={brand.id} className="font-semibold">
                    &bull; {brand.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#1D3D73]/85">{t.brandsFallback}</p>
            )}
          </div>

          <div className="card-brand bg-[#F4F6F9] p-6">
            <h2 className="text-base font-bold text-[#0B2046] mb-3">
              {t.capacityTitle}
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              {t.capacityDesc}
            </p>
          </div>

          <div className="card-brand bg-[#F4F6F9] p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-[#FF8000]" />
              <h2 className="text-base font-bold text-[#0B2046]">
                {t.warrantyTitle}
              </h2>
            </div>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-3">
              {t.warrantyDescPrefix} {settings.default_warranty_months || 12}{" "}
              {t.warrantyMonthsUnit}
            </p>
            <Link
              href={localizePath(locale, "/contact")}
              className="text-xs font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
            >
              {t.warrantyContact}
            </Link>
          </div>
        </div>

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold text-[#0B2046] mb-2">
            {t.enquiryHeading}
          </h2>
          <p className="text-sm text-[#1D3D73]/85 mb-6">
            {t.enquirySubtitle}
          </p>
          <BatteryEnquiryForm locale={locale} />
        </section>
      </div>
    </div>
  );
}
