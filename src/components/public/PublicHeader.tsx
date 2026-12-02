"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, ShieldCheck } from "lucide-react";
import type { BusinessSettings } from "@/types/database";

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
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      {/* Top utility bar */}
      <div className="bg-[#101F38] text-white text-xs py-2 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F49A17]" />
            <span>{settings.availability_text || "24/7 Roadside Assistance"} — Dubai &amp; Sharjah</span>
          </div>
          <div className="flex items-center gap-4">
            {settings.official_phone && (
              <a
                href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#F49A17] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#F49A17]" />
                {settings.official_phone}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#101F38] text-white font-bold text-lg tracking-tight">
              ES
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-[#101F38]">
                EUROSWIFT
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#1479D1]">
                Auto Services Mobile
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-[#1479D1] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/request-assistance"
              className="rounded-md bg-[#F49A17] px-4 py-2.5 text-sm font-semibold text-[#101F38] hover:bg-[#D9820B] transition-colors shadow-xs"
            >
              Request Assistance
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden rounded-md p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1479D1]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/request-assistance"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block w-full rounded-md bg-[#F49A17] px-4 py-2.5 text-center text-sm font-semibold text-[#101F38]"
          >
            Request Assistance
          </Link>
        </div>
      )}
    </header>
  );
}
