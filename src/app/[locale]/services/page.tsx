import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getPublishedComparisons } from "@/lib/service-comparisons";
import { BeforeAfterSlider } from "@/components/public/BeforeAfterSlider";
import { isValidLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getServicesByLocale } from "@/lib/i18n/localized-services";
import { SERVICES_DATA } from "@/lib/services-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const t = getDictionary(activeLocale).servicesPage;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "/services",
  });
}

export default async function ServicesOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.servicesPage;
  const services = getServicesByLocale(locale);
  const comparisons = await getPublishedComparisons();

  return (
    <div className="py-12 sm:py-16 bg-[#F4F6F9]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.services, path: "/services" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs locale={locale} items={[{ label: dict.nav.services }]} />

        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            {t.label}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            {t.heading}
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/85">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const canonicalTitle = SERVICES_DATA[idx]?.title ?? service.title;
            return (
              <article
                key={service.slug}
                className="card-brand flex flex-col overflow-hidden group"
              >
                <div className="relative h-52 w-full bg-[#F4F6F9] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold text-[#0B2046] mb-2">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#1D3D73]/85 leading-relaxed flex-1 mb-5">
                    {service.shortDescription}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#D0D7DE]">
                    <Link
                      href={localizePath(locale, `/services/${service.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#0B2046] transition-colors"
                    >
                      {t.detailsLink}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                    <Link
                      href={`${localizePath(locale, "/request-assistance")}?service=${encodeURIComponent(canonicalTitle)}`}
                      className="text-xs font-bold uppercase tracking-wider text-[#FF8000] hover:text-[#E06D00] transition-colors"
                    >
                      {t.bookNow}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {comparisons.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#D0D7DE]">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                {t.beforeAfterLabel}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
                {t.beforeAfterHeading}
              </h2>
              <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {comparisons.map((comp) => {
                const matchedSvc = services.find(
                  (s) => s.slug === comp.service_slug
                );
                return (
                  <div key={comp.id} className="card-brand p-5 space-y-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0072C6]">
                        {matchedSvc?.title ?? comp.service_title}
                      </span>
                      {comp.comparison_title && (
                        <h3 className="mt-1 text-lg font-bold text-[#0B2046]">
                          {comp.comparison_title}
                        </h3>
                      )}
                      {comp.description && (
                        <p className="mt-1 text-sm text-[#1D3D73]/85">
                          {comp.description}
                        </p>
                      )}
                    </div>
                    <BeforeAfterSlider
                      beforeUrl={comp.before_image_url!}
                      afterUrl={comp.after_image_url!}
                      beforeLabel={dict.slider.before}
                      afterLabel={dict.slider.after}
                      errorText={dict.slider.error}
                      beforeAlt={
                        comp.alt_text
                          ? `${comp.alt_text} (${dict.slider.before})`
                          : `${matchedSvc?.title ?? comp.service_title}`
                      }
                      afterAlt={
                        comp.alt_text
                          ? `${comp.alt_text} (${dict.slider.after})`
                          : `${matchedSvc?.title ?? comp.service_title}`
                      }
                      beforePosition={comp.before_focal_position}
                      afterPosition={comp.after_focal_position}
                      label={`${matchedSvc?.title ?? comp.service_title} ${t.beforeAfterHeading}`}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
