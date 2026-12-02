import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import type { BusinessSettings } from "@/types/database";
import { EuroSwiftLogo } from "@/components/public/EuroSwiftLogo";

export function PublicFooter({ settings }: { settings: BusinessSettings }) {
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");

  return (
    <footer className="bg-[#0B2046] text-[#D0D7DE] border-t-4 border-[#FF8000]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div>
            <div className="mb-4">
              <EuroSwiftLogo variant="dark" logoUrl={settings.logo_url} />
            </div>
            <p className="text-sm font-medium text-white leading-relaxed mb-2.5">
              Fast Response. Reliable Service. Wherever You Need Us.
            </p>
            <p className="text-xs text-[#8A95A5] leading-relaxed">
              Mobile roadside assistance and automotive battery services across
              Dubai and Sharjah, United Arab Emirates.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4 pb-2 border-b border-[#1D3D73]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/battery-replacement"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Battery Replacement
                </Link>
              </li>
              <li>
                <Link
                  href="/services/tyre-change"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Tyre Change
                </Link>
              </li>
              <li>
                <Link
                  href="/services/jump-start-assistance"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Jump Start Assistance
                </Link>
              </li>
              <li>
                <Link
                  href="/services/emergency-fuel-delivery"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Emergency Fuel Delivery
                </Link>
              </li>
              <li>
                <Link
                  href="/services/locked-car-access-support"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Locked Car Access Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4 pb-2 border-b border-[#1D3D73]">
              Coverage &amp; Info
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/coverage/dubai"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Dubai Roadside Coverage
                </Link>
              </li>
              <li>
                <Link
                  href="/coverage/sharjah"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Sharjah Roadside Coverage
                </Link>
              </li>
              <li>
                <Link
                  href="/battery-solutions"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  Battery Solutions (SMF / AGM / EFB)
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#00A5FF] transition-colors"
                >
                  About EuroSwift
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4 pb-2 border-b border-[#1D3D73]">
              Contact &amp; Dispatch
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FF8000] shrink-0 mt-0.5" />
                <span>Dubai &amp; Sharjah, United Arab Emirates</span>
              </li>
              {settings.official_phone ? (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <a
                    href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                    className="text-white hover:text-[#00A5FF] transition-colors"
                  >
                    {settings.official_phone}
                  </a>
                </li>
              ) : (
                <li className="text-xs text-[#8A95A5]">
                  Phone: Configurable in Admin Settings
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
                    WhatsApp Support
                  </a>
                </li>
              )}
              {settings.business_email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <a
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
            &copy; {new Date().getFullYear()} {settings.business_name}. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/request-assistance"
              className="font-semibold text-[#FF8000] hover:text-[#FFAA00] transition-colors"
            >
              Book a Service
            </Link>
            <Link
              href="/contact"
              className="text-[#D0D7DE] hover:text-[#00A5FF] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
