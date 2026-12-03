import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck, Target, Eye, HeartHandshake, ArrowRight } from "lucide-react";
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
  const t = getDictionary(activeLocale).about;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "/about",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.about;

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.about, path: "/about" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs locale={locale} items={[{ label: dict.nav.about }]} />

        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            {t.label}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            {t.heading1}{" "}
            <span className="italic text-[#0072C6]">{t.heading2}</span>
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-5 text-base text-[#1D3D73]/90 leading-relaxed">
            {t.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <Target className="h-6 w-6 text-[#0072C6] mb-3" />
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              {t.missionTitle}
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              {t.missionDesc}
            </p>
          </div>
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <Eye className="h-6 w-6 text-[#FF8000] mb-3" />
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              {t.visionTitle}
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              {t.visionDesc}
            </p>
          </div>
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <HeartHandshake className="h-6 w-6 text-[#0B2046] mb-3" />
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              {t.commitmentTitle}
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              {t.commitmentDesc}
            </p>
          </div>
        </div>

        <div className="rounded-md bg-[#0B2046] text-white p-8 border-s-4 border-[#FF8000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 text-[#FF8000] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold">{t.ctaTitle}</h2>
              <p className="text-sm text-[#D0D7DE] mt-1">{t.ctaDesc}</p>
            </div>
          </div>
          <Link
            href={localizePath(locale, "/request-assistance")}
            className="btn-primary shrink-0"
          >
            {dict.nav.bookService}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
