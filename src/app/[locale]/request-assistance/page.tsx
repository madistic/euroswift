import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getActiveBatteryBrands } from "@/lib/public-settings";
import { AssistanceRequestForm } from "@/components/public/AssistanceRequestForm";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const t = getDictionary(activeLocale).requestPage;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "/request-assistance",
  });
}

export default async function RequestAssistancePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.requestPage;

  const [brands, query] = await Promise.all([
    getActiveBatteryBrands(),
    searchParams,
  ]);

  const validServices = [
    "Battery Replacement",
    "Tyre Change",
    "Jump Start Assistance",
    "Emergency Fuel Delivery",
    "Locked Car Access Support",
  ];

  const defaultService =
    query.service && validServices.includes(query.service)
      ? query.service
      : "Battery Replacement";

  return (
    <div className="py-12 sm:py-16 bg-[#F4F6F9]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.bookService, path: "/request-assistance" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[{ label: dict.nav.bookService }]}
        />

        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            {t.label}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            {t.heading}
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-sm sm:text-base text-[#1D3D73]/85">
            {t.subtitle}
          </p>
        </div>

        <AssistanceRequestForm
          brands={brands}
          defaultService={defaultService}
          locale={locale}
        />
      </div>
    </div>
  );
}
