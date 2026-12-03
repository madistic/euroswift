import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getPublishedComparisonBySlug } from "@/lib/service-comparisons";
import { BeforeAfterSlider } from "@/components/public/BeforeAfterSlider";
import {
  isValidLocale,
  localizePath,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getServicesByLocale } from "@/lib/i18n/localized-services";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    SERVICES_DATA.map((service) => ({ locale, slug: service.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const service = getServicesByLocale(activeLocale).find(
    (s) => s.slug === slug
  );
  if (!service) return {};
  return buildPageMetadata({
    locale: activeLocale,
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.servicesPage;
  const service = getServicesByLocale(locale).find((s) => s.slug === slug);
  const canonicalService = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service || !canonicalService) notFound();

  const comparison = await getPublishedComparisonBySlug(slug);
  const siteUrl = getSiteUrl();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    inLanguage: locale,
    provider: {
      "@type": "AutomotiveBusiness",
      name: dict.brand.name,
      url: `${siteUrl}/${locale}`,
    },
    areaServed: ["Dubai", "Sharjah"],
    url: `${siteUrl}/${locale}/services/${service.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.services, path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ],
          locale
        )}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: dict.nav.services, href: localizePath(locale, "/services") },
            { label: service.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              {dict.nav.services}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
              {service.title} {t.inDubaiSharjah}
            </h1>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
            <p className="mt-4 text-base text-[#1D3D73]/90 leading-relaxed">
              {service.intro}
            </p>
            <div className="mt-6">
              <Link
                href={`${localizePath(locale, "/request-assistance")}?service=${encodeURIComponent(canonicalService.title)}`}
                className="btn-primary px-6 py-3"
              >
                {t.bookPrefix} {service.title}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[#D0D7DE] shadow-sm">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <section className="card-brand p-6 bg-[#F4F6F9]">
            <h2 className="text-xl font-bold text-[#0B2046] mb-4">
              {t.howWorksTitle}
            </h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-[#0B2046]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[#0B2046] text-xs font-bold text-[#FFAA00]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="card-brand p-6">
            <h2 className="text-xl font-bold text-[#0B2046] mb-4">
              {t.benefitsTitle}
            </h2>
            <ul className="space-y-3">
              {service.benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm text-[#0B2046]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0072C6] mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-[#D0D7DE] flex items-start gap-2 text-xs text-[#1D3D73]">
              <MapPin className="h-4 w-4 text-[#FF8000] shrink-0 mt-0.5" />
              <span>{service.coverageNote}</span>
            </div>
          </section>
        </div>

        {comparison &&
          comparison.before_image_url &&
          comparison.after_image_url && (
            <section className="mb-12">
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                  {t.beforeAfterLabel}
                </span>
                <h2 className="mt-1.5 text-2xl font-bold text-[#0B2046]">
                  {t.beforeAfterHeading}
                </h2>
                <div className="mt-2 h-1 w-14 bg-[#FF8000]" />
                {comparison.comparison_title && (
                  <h3 className="mt-4 text-base font-bold text-[#0B2046]">
                    {comparison.comparison_title}
                  </h3>
                )}
                {comparison.description && (
                  <p className="mt-1.5 text-sm text-[#1D3D73]/85 leading-relaxed">
                    {comparison.description}
                  </p>
                )}
              </div>
              <BeforeAfterSlider
                beforeUrl={comparison.before_image_url}
                afterUrl={comparison.after_image_url}
                beforeLabel={dict.slider.before}
                afterLabel={dict.slider.after}
                errorText={dict.slider.error}
                beforeAlt={
                  comparison.alt_text
                    ? `${comparison.alt_text} (${dict.slider.before})`
                    : `${service.title}`
                }
                afterAlt={
                  comparison.alt_text
                    ? `${comparison.alt_text} (${dict.slider.after})`
                    : `${service.title}`
                }
                beforePosition={comparison.before_focal_position}
                afterPosition={comparison.after_focal_position}
                label={`${service.title} ${t.beforeAfterHeading}`}
              />
            </section>
          )}

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#0B2046] mb-5">
            {t.faqTitle}
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq, index) => (
              <div key={index} className="card-brand p-5">
                <h3 className="text-base font-bold text-[#0B2046] mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-md bg-[#0B2046] text-white p-7 sm:p-8 border-s-4 border-[#FF8000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">
              {dict.home.ctaHeading1}{" "}
              <span className="italic text-[#FFAA00]">
                {dict.home.ctaHeading2}
              </span>
            </h2>
            <p className="text-sm text-[#D0D7DE] mt-1">
              {service.coverageNote}
            </p>
          </div>
          <Link
            href={`${localizePath(locale, "/request-assistance")}?service=${encodeURIComponent(canonicalService.title)}`}
            className="btn-primary shrink-0 px-6 py-3"
          >
            {t.bookPrefix} {service.title}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </section>
      </div>
    </div>
  );
}
