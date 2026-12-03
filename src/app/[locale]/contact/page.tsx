import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublicBusinessSettings } from "@/lib/public-settings";
import { ContactForm } from "@/components/public/ContactForm";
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
  const t = getDictionary(activeLocale).contactPage;
  return buildPageMetadata({
    locale: activeLocale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const t = dict.contactPage;
  const settings = await getPublicBusinessSettings();
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.contact, path: "/contact" },
          ],
          locale
        )}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs locale={locale} items={[{ label: dict.nav.contact }]} />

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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="card-brand bg-[#F4F6F9] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#0072C6] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    {t.phoneLabel}
                  </h2>
                  {settings.official_phone ? (
                    <a
                      dir="ltr"
                      href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                      className="text-base font-semibold text-[#0B2046] hover:text-[#0072C6]"
                    >
                      {settings.official_phone}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8A95A5]">{t.pendingConfig}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-[#FF8000] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    {t.whatsappLabel}
                  </h2>
                  {cleanWa ? (
                    <a
                      dir="ltr"
                      href={`https://wa.me/${cleanWa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#0B2046] hover:text-[#0072C6]"
                    >
                      {settings.whatsapp_number}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8A95A5]">{t.pendingConfig}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#0072C6] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    {t.emailLabel}
                  </h2>
                  {settings.business_email ? (
                    <a
                      dir="ltr"
                      href={`mailto:${settings.business_email}`}
                      className="text-base font-semibold text-[#0B2046] hover:text-[#0072C6]"
                    >
                      {settings.business_email}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8A95A5]">{t.pendingConfig}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#0B2046] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    {t.coverageLabel}
                  </h2>
                  <p className="text-sm font-medium text-[#0B2046]">
                    {dict.brand.coverageTag}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#0072C6] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    {t.availabilityLabel}
                  </h2>
                  <p className="text-sm font-medium text-[#0B2046]">
                    {locale === "ar"
                      ? dict.nav.defaultAvailability
                      : settings.availability_text || dict.nav.defaultAvailability}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
