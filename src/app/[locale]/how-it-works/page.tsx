import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
  const t = getDictionary(activeLocale).howItWorksPage;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "/how-it-works",
  });
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.howItWorksPage;

  return (
    <div className="py-12 sm:py-16 bg-[#F4F6F9]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.howItWorks, path: "/how-it-works" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs locale={locale} items={[{ label: dict.nav.howItWorks }]} />

        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            {t.label}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            {t.heading}
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
        </div>

        <div className="space-y-4 mb-10">
          {dict.home.steps.map((s) => (
            <div key={s.step} className="card-brand flex items-start gap-5 p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0B2046] text-sm font-bold text-[#FFAA00] -skew-x-6">
                <span className="skew-x-6">{s.step}</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0B2046] mb-1">
                  {s.title}
                </h2>
                <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href={localizePath(locale, "/request-assistance")}
          className="btn-primary px-6 py-3"
        >
          {t.cta}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
    </div>
  );
}
