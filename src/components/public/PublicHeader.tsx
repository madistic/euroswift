"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import type { BusinessSettings } from "@/types/database";
import { EuroSwiftLogo } from "@/components/public/EuroSwiftLogo";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

function LanguageSwitcher({
  locale,
  pathname,
  onSwitch,
}: {
  locale: Locale;
  pathname: string;
  onSwitch?: () => void;
}) {
  const switchHref = (target: Locale) => {
    const stripped = pathname.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
    const base = localizePath(target, stripped);
    if (typeof window !== "undefined" && window.location.search) {
      return `${base}${window.location.search}`;
    }
    return base;
  };

  return (
    <div
      dir="ltr"
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-md border border-[#D0D7DE] bg-[#F4F6F9] p-0.5 text-xs font-bold"
    >
      <Link
        href={switchHref("en")}
        onClick={onSwitch}
        className={`rounded-sm px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-[#0B2046] text-white"
            : "text-[#0B2046] hover:text-[#0072C6]"
        }`}
      >
        EN
      </Link>
      <span aria-hidden="true" className="text-[#8A95A5] px-0.5">
        |
      </span>
      <Link
        href={switchHref("ar")}
        onClick={onSwitch}
        className={`rounded-sm px-2.5 py-1 transition-colors ${
          locale === "ar"
            ? "bg-[#0B2046] text-white"
            : "text-[#0B2046] hover:text-[#0072C6]"
        }`}
      >
        عربي
      </Link>
    </div>
  );
}

export function PublicHeader({
  settings,
  locale,
}: {
  settings: BusinessSettings;
  locale: Locale;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getDictionary(locale);

  const navLinks = [
    { href: localizePath(locale, "/"), label: t.nav.home, exact: true },
    { href: localizePath(locale, "/services"), label: t.nav.services },
    {
      href: localizePath(locale, "/battery-solutions"),
      label: t.nav.batterySolutions,
    },
    { href: localizePath(locale, "/coverage/dubai"), label: t.nav.dubai },
    { href: localizePath(locale, "/coverage/sharjah"), label: t.nav.sharjah },
    { href: localizePath(locale, "/how-it-works"), label: t.nav.howItWorks },
    { href: localizePath(locale, "/about"), label: t.nav.about },
    { href: localizePath(locale, "/contact"), label: t.nav.contact },
  ];

  const isActiveLink = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D0D7DE] bg-[#FFFFFF]">
      {/* Top utility bar */}
      <div className="bg-[#0B2046] text-white text-xs py-2 px-4 border-b border-[#1D3D73]">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FF8000] shrink-0" />
            <span className="font-medium tracking-wide">
              {locale === "ar"
                ? t.nav.defaultAvailability
                : settings.availability_text || t.nav.defaultAvailability}{" "}
              &mdash; {locale === "ar" ? "دبي والشارقة" : "Dubai & Sharjah"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {settings.official_phone && (
              <a
                dir="ltr"
                href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFAA00] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF8000]" />
                {settings.official_phone}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          <Link
            href={localizePath(locale, "/")}
            className="py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072C6] rounded-sm"
            aria-label="EUROSWIFT Home"
          >
            <EuroSwiftLogo variant="light" logoUrl={settings.logo_url} />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5"
          >
            {navLinks.map((link) => {
              const active = isActiveLink(link.href, link.exact);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-semibold transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? "text-[#0072C6]"
                      : "text-[#0B2046] hover:text-[#0072C6]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#FF8000]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher locale={locale} pathname={pathname} />
            <Link
              href={localizePath(locale, "/request-assistance")}
              className="btn-primary px-4 py-2.5 text-sm whitespace-nowrap"
            >
              {t.nav.bookService}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher locale={locale} pathname={pathname} />
            <button
              type="button"
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D0D7DE] text-[#0B2046] hover:border-[#0072C6] hover:text-[#0072C6] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D0D7DE] bg-[#FFFFFF] px-4 py-4 space-y-1.5 shadow-md">
          {navLinks.map((link) => {
            const active = isActiveLink(link.href, link.exact);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#F4F6F9] text-[#0072C6] border-s-4 border-[#FF8000]"
                    : "text-[#0B2046] hover:bg-[#F4F6F9] hover:text-[#0072C6]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href={localizePath(locale, "/request-assistance")}
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full py-3 text-center"
            >
              {t.nav.bookService}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
