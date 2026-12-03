import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { isValidLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const t = getDictionary(activeLocale).coverage;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.sharjahMetaTitle,
    description: t.sharjahMetaDesc,
    path: "/coverage/sharjah",
  });
}

export default async function SharjahCoveragePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.coverage;

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.home.viewSharjah, path: "/coverage/sharjah" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[{ label: dict.home.viewSharjah }]}
        />

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FF8000]">
            <MapPin className="h-4 w-4" />
            {t.sharjahLabel}
          </div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            {t.sharjahHeading}
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/90 leading-relaxed">
            {t.sharjahIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <h2 className="text-lg font-bold text-[#0B2046] mb-4">
              {t.sharjahAreasTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#0B2046]">
              {t.sharjahAreas.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0072C6] shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-brand p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0B2046] mb-3">
                {t.sharjahServicesTitle}
              </h2>
              <ul className="space-y-2 text-sm text-[#1D3D73]/85 mb-6">
                {t.servicesBullets.map((b) => (
                  <li key={b}>&bull; {b}</li>
                ))}
              </ul>
            </div>
            <Link
              href={localizePath(locale, "/request-assistance")}
              className="btn-primary w-full py-3"
            >
              {t.sharjahCta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
