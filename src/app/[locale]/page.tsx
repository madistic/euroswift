import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Clock,
  Wrench,
  MapPin,
  BatteryCharging,
  ShieldCheck,
  Zap,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublicBusinessSettings } from "@/lib/public-settings";
import { isValidLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getServicesByLocale } from "@/lib/i18n/localized-services";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  return buildPageMetadata({
    locale: activeLocale,
    title:
      activeLocale === "ar"
        ? "يوروسويفت – المساعدة على الطريق وتبديل بطاريات السيارات في دبي والشارقة"
        : "EUROSWIFT – Mobile Roadside Assistance & Car Battery Replacement Dubai & Sharjah",
    description:
      activeLocale === "ar"
        ? "هل تعطلت سيارتك على الطريق؟ يوروسويفت على بُعد اتصال واحد. خدمة 24/7 لتبديل البطاريات والإطارات واشتراك التشغيل وتوصيل الوقود في دبي والشارقة."
        : "Stranded on the Road? EuroSwift Is Just a Call Away. Professional 24/7 roadside assistance, mobile battery replacement, tyre change, jump start, and fuel delivery in Dubai and Sharjah.",
    path: "/",
    keywords:
      activeLocale === "ar"
        ? [
            "المساعدة على الطريق دبي",
            "تبديل بطارية السيارة دبي",
            "المساعدة على الطريق الشارقة",
          ]
        : [
            "Roadside Assistance Dubai",
            "Mobile Battery Replacement Dubai",
            "Car Battery Replacement Dubai",
            "Roadside Assistance Sharjah",
            "Car Jump Start Dubai",
            "Tyre Change Assistance Dubai",
            "Emergency Fuel Delivery Dubai",
          ],
  });
}

const WHY_ICONS = [Zap, Wrench, MapPin, BatteryCharging, Clock, ShieldCheck];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = getDictionary(locale);
  const services = getServicesByLocale(locale);
  const settings = await getPublicBusinessSettings();
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#0B2046] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 end-0 h-full w-1/3 bg-[#1D3D73]/40 -skew-x-12 translate-x-24 rtl:-translate-x-24 pointer-events-none"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#1D3D73] border-s-4 border-[#FF8000] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFAA00] -skew-x-6">
                <span className="skew-x-6">{t.home.heroBadge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.18]">
                {t.home.heroTitlePart1}{" "}
                <span className="italic text-[#FF8000]">
                  {t.home.heroTitlePart2}
                </span>
              </h1>

              <p className="text-lg text-white/95 font-medium leading-relaxed">
                {t.home.heroSubtitle}
              </p>

              <p className="text-sm sm:text-base text-[#D0D7DE] leading-relaxed max-w-2xl">
                {t.home.heroDesc}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href={localizePath(locale, "/request-assistance")}
                  className="btn-primary px-6 py-3.5 text-sm uppercase tracking-wide"
                >
                  {t.home.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href={localizePath(locale, "/services")}
                  className="inline-flex items-center justify-center rounded-md border border-white/80 bg-white/10 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white hover:bg-white hover:text-[#0B2046] transition-colors duration-200"
                >
                  {t.home.heroSecondaryCta}
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#1D3D73]">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <span>{t.home.trust1}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#00A5FF] shrink-0" />
                  <span>{t.home.trust2}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <span>{t.home.trust3}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border-2 border-[#1D3D73] shadow-xl">
                <Image
                  src="/images/hero-roadside.jpg"
                  alt={
                    locale === "ar"
                      ? "مركبة يوروسويفت للمساعدة على الطريق في دبي"
                      : "EuroSwift mobile roadside assistance van in Dubai"
                  }
                  fill
                  priority
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1.5 bg-[#FF8000]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose EuroSwift */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              {t.home.whyLabel}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
              {t.home.whyHeading1}{" "}
              <span className="italic text-[#0072C6]">{t.home.whyHeading2}</span>
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.home.whyItems.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div key={item.title} className="card-brand p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F4F6F9] border border-[#D0D7DE] text-[#0072C6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2046] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-[#F4F6F9] border-y border-[#D0D7DE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                {t.home.servicesLabel}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
                {t.home.servicesHeading}
              </h2>
              <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
            </div>
            <Link
              href={localizePath(locale, "/services")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#0B2046] transition-colors"
            >
              {t.home.viewAllServices}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                className="card-brand flex flex-col overflow-hidden group"
              >
                <div className="relative h-48 w-full bg-[#F4F6F9] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-[#0B2046] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#1D3D73]/85 leading-relaxed flex-1 mb-4">
                    {service.shortDescription}
                  </p>
                  <Link
                    href={localizePath(locale, `/services/${service.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
                  >
                    {t.home.learnMore}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Battery Solutions Preview */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                {t.home.batteryLabel}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046] mb-4">
                {t.home.batteryHeading}
              </h2>
              <div className="mb-4 h-1 w-16 bg-[#FF8000]" />
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-6">
                {t.home.batteryDesc}
              </p>
              <Link
                href={localizePath(locale, "/battery-solutions")}
                className="btn-secondary-navy"
              >
                {t.home.exploreBattery}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {t.home.batteryTechs.map((tech, idx) => (
                <div key={tech.code} className="card-brand p-5 bg-[#F4F6F9]">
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
                  <h3 className="text-base font-bold text-[#0B2046] mb-2">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-[#1D3D73]/85 leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Coverage */}
      <section className="py-16 bg-[#F4F6F9] border-y border-[#D0D7DE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              {t.home.coverageLabel}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
              {t.home.coverageHeading}
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-brand p-6 sm:p-8 border-t-4 border-t-[#0072C6]">
              <div className="flex items-center gap-2.5 mb-3">
                <MapPin className="h-5 w-5 text-[#0072C6]" />
                <h3 className="text-xl font-bold text-[#0B2046]">
                  {t.home.dubaiTitle}
                </h3>
              </div>
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-5">
                {t.home.dubaiDesc}
              </p>
              <Link
                href={localizePath(locale, "/coverage/dubai")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
              >
                {t.home.viewDubai}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="card-brand p-6 sm:p-8 border-t-4 border-t-[#FF8000]">
              <div className="flex items-center gap-2.5 mb-3">
                <MapPin className="h-5 w-5 text-[#FF8000]" />
                <h3 className="text-xl font-bold text-[#0B2046]">
                  {t.home.sharjahTitle}
                </h3>
              </div>
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-5">
                {t.home.sharjahDesc}
              </p>
              <Link
                href={localizePath(locale, "/coverage/sharjah")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
              >
                {t.home.viewSharjah}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              {t.home.howLabel}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
              {t.home.howHeading}
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {t.home.steps.map((item) => (
              <div key={item.step} className="card-brand p-5">
                <span className="inline-block bg-[#0B2046] text-[#FFAA00] text-xs font-bold px-2.5 py-1 rounded-sm mb-3 -skew-x-6">
                  <span className="inline-block skew-x-6">
                    {t.home.stepPrefix} {item.step}
                  </span>
                </span>
                <h3 className="text-base font-bold text-[#0B2046] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1D3D73]/85 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#0B2046] text-white py-14 border-t border-[#1D3D73]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              {t.home.ctaHeading1}{" "}
              <span className="italic text-[#FFAA00]">
                {t.home.ctaHeading2}
              </span>
            </h2>
            <p className="mt-2 text-sm text-[#D0D7DE]">
              {locale === "ar"
                ? t.nav.defaultAvailability
                : settings.availability_text || t.nav.defaultAvailability}{" "}
              &mdash; {t.brand.coverageTag}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {settings.official_phone && (
              <a
                href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                className="btn-primary px-5 py-3"
              >
                <Phone className="h-4 w-4" />
                {t.home.callNow}
              </a>
            )}
            {cleanWa && (
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#0072C6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#00A5FF] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                {t.home.whatsapp}
              </a>
            )}
            <Link
              href={localizePath(locale, "/request-assistance")}
              className="btn-primary px-5 py-3"
            >
              {t.nav.bookService}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
