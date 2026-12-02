"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import type { BusinessSettings } from "@/types/database";
import { EuroSwiftLogo } from "@/components/public/EuroSwiftLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/battery-solutions", label: "Battery Solutions" },
  { href: "/coverage/dubai", label: "Dubai" },
  { href: "/coverage/sharjah", label: "Sharjah" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicHeader({ settings }: { settings: BusinessSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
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
              {settings.availability_text || "24/7 Roadside Assistance"} &mdash; Dubai &amp; Sharjah
            </span>
          </div>
          <div className="flex items-center gap-4">
            {settings.official_phone && (
              <a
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
            href="/"
            className="py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072C6] rounded-sm"
            aria-label="EUROSWIFT Home"
          >
            <EuroSwiftLogo variant="light" logoUrl={settings.logo_url} />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-semibold transition-colors duration-200 ${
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
            <Link
              href="/request-assistance"
              className="btn-primary px-5 py-2.5 text-sm"
            >
              Book a Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D0D7DE] text-[#0B2046] hover:border-[#0072C6] hover:text-[#0072C6] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D0D7DE] bg-[#FFFFFF] px-4 py-4 space-y-1.5 shadow-md">
          {NAV_LINKS.map((link) => {
            const active = isActiveLink(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#F4F6F9] text-[#0072C6] border-l-4 border-[#FF8000]"
                    : "text-[#0B2046] hover:bg-[#F4F6F9] hover:text-[#0072C6]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/request-assistance"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full py-3 text-center"
            >
              Book a Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
