import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import type { BusinessSettings } from "@/types/database";
import { EuroSwiftLogo } from "@/components/public/EuroSwiftLogo";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getServicesByLocale } from "@/lib/i18n/localized-services";

export function PublicFooter({
  settings,
  locale,
}: {
  settings: BusinessSettings;
  locale: Locale;
}) {
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");
  const t = getDictionary(locale);
  const services = getServicesByLocale(locale);

  return (
    <footer className="bg-[#0B2046] text-[#D0D7DE] border-t-4 border-[#FF8000]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div>
            <div className="mb-4">
              <EuroSwiftLogo variant="dark" logoUrl={settings.logo_url} />
            </div>
            <p className="text-sm font-medium text-white leading-relaxed mb-2.5">
              {t.brand.tagline}
            </p>
            <p className="text-xs text-[#8A95A5] leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4 pb-2 border-b border-[#1D3D73]">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={localizePath(locale, `/services/${s.slug}`)}
                    className="hover:text-[#00A5FF] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4 pb-2 border-b border-[#1D3D73]">
              {t.footer.coverageHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={localizePath(locale, "/coverage/dubai")}
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  {t.home.viewDubai}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath(locale, "/coverage/sharjah")}
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  {t.home.viewSharjah}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath(locale, "/battery-solutions")}
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  {t.nav.batterySolutions}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath(locale, "/how-it-works")}
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath(locale, "/about")}
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4 pb-2 border-b border-[#1D3D73]">
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FF8000] shrink-0 mt-0.5" />
                <span>{t.brand.coverageTag}</span>
              </li>
              {settings.official_phone ? (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <a
                    dir="ltr"
                    href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                    className="text-white hover:text-[#00A5FF] transition-colors"
                  >
                    {settings.official_phone}
                  </a>
                </li>
              ) : (
                <li className="text-xs text-[#8A95A5]">
                  {t.footer.phonePending}
                </li>
              )}
              {cleanWa && (
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <a
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#00A5FF] transition-colors"
                  >
                    {t.footer.whatsappSupport}
                  </a>
                </li>
              )}
              {settings.business_email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <a
                    dir="ltr"
                    href={`mailto:${settings.business_email}`}
                    className="text-white hover:text-[#00A5FF] transition-colors"
                  >
                    {settings.business_email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#1D3D73] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A95A5]">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {locale === "ar" ? t.brand.name : settings.business_name}.{" "}
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href={localizePath(locale, "/request-assistance")}
              className="font-semibold text-[#FF8000] hover:text-[#FFAA00] transition-colors"
            >
              {t.nav.bookService}
            </Link>
            <Link
              href={localizePath(locale, "/contact")}
              className="text-[#D0D7DE] hover:text-[#00A5FF] transition-colors"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
