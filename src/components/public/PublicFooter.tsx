import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import type { BusinessSettings } from "@/types/database";

export function PublicFooter({ settings }: { settings: BusinessSettings }) {
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");

  return (
    <footer className="bg-[#101F38] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#1479D1] text-white font-bold text-lg">
                ES
              </div>
              <div>
                <span className="block text-base font-bold text-white">EUROSWIFT</span>
                <span className="block text-[11px] uppercase tracking-wider text-[#F49A17]">
                  Auto Services Mobile
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-3">
              Fast Response. Reliable Service. Wherever You Need Us.
            </p>
            <p className="text-xs text-slate-400">
              Mobile roadside assistance and automotive battery services across Dubai and Sharjah, UAE.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/battery-replacement" className="hover:text-[#F49A17] transition-colors">
                  Battery Replacement
                </Link>
              </li>
              <li>
                <Link href="/services/tyre-change" className="hover:text-[#F49A17] transition-colors">
                  Tyre Change
                </Link>
              </li>
              <li>
                <Link href="/services/jump-start-assistance" className="hover:text-[#F49A17] transition-colors">
                  Jump Start Assistance
                </Link>
              </li>
              <li>
                <Link href="/services/emergency-fuel-delivery" className="hover:text-[#F49A17] transition-colors">
                  Emergency Fuel Delivery
                </Link>
              </li>
              <li>
                <Link href="/services/locked-car-access-support" className="hover:text-[#F49A17] transition-colors">
                  Locked Car Access Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Coverage &amp; Info
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/coverage/dubai" className="hover:text-[#F49A17] transition-colors">
                  Dubai Roadside Coverage
                </Link>
              </li>
              <li>
                <Link href="/coverage/sharjah" className="hover:text-[#F49A17] transition-colors">
                  Sharjah Roadside Coverage
                </Link>
              </li>
              <li>
                <Link href="/battery-solutions" className="hover:text-[#F49A17] transition-colors">
                  Battery Solutions (SMF / AGM / EFB)
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#F49A17] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F49A17] transition-colors">
                  About EuroSwift
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact &amp; Dispatch
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#F49A17] shrink-0 mt-0.5" />
                <span>Dubai &amp; Sharjah, United Arab Emirates</span>
              </li>
              {settings.official_phone ? (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#F49A17] shrink-0" />
                  <a
                    href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.official_phone}
                  </a>
                </li>
              ) : (
                <li className="text-xs text-slate-400">
                  Phone: Configurable in Admin Settings
                </li>
              )}
              {cleanWa && (
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#F49A17] shrink-0" />
                  <a
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Support
                  </a>
                </li>
              )}
              {settings.business_email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#F49A17] shrink-0" />
                  <a
                    href={`mailto:${settings.business_email}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.business_email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {settings.business_name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/request-assistance" className="text-[#F49A17] hover:underline">
              Request Assistance
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
