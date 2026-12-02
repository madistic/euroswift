import Link from "next/link";
import { ShieldCheck, BatteryCharging } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getActiveBatteryBrands,
  getPublicBusinessSettings,
} from "@/lib/public-settings";
import { BatteryEnquiryForm } from "@/components/public/BatteryEnquiryForm";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Automotive Battery Solutions (SMF, AGM, EFB) | EUROSWIFT",
  description:
    "Learn about SMF, AGM, and EFB automotive battery technologies, compatibility, and warranty coverage from EuroSwift in Dubai and Sharjah.",
  path: "/battery-solutions",
  keywords: [
    "Car Battery Replacement Dubai",
    "AGM Battery Dubai",
    "EFB Battery Dubai",
    "SMF Car Battery UAE",
  ],
});

export default async function BatterySolutionsPage() {
  const [brands, settings] = await Promise.all([
    getActiveBatteryBrands(),
    getPublicBusinessSettings(),
  ]);

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Battery Solutions", path: "/battery-solutions" },
        ])}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Battery Solutions" }]} />

        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            Battery Technologies
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            Automotive Battery Solutions
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/90 leading-relaxed">
            Selecting the correct battery technology and ampere-hour (Ah) rating
            is essential for reliable starting and vehicle electrical health in
            UAE driving conditions. EuroSwift supplies and installs SMF, AGM,
            and EFB batteries directly at your location.
          </p>
        </div>

        {/* Battery Technologies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="card-brand p-6">
            <span className="inline-block rounded-sm bg-[#0072C6]/10 border border-[#0072C6]/20 px-2.5 py-1 text-xs font-bold text-[#0072C6] mb-3">
              SMF
            </span>
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              Sealed Maintenance Free
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-3">
              Factory-sealed lead-acid batteries designed to minimize water loss
              and require no routine electrolyte topping up.
            </p>
            <p className="text-xs text-[#8A95A5]">
              <strong className="text-[#0B2046]">Best suited for:</strong>{" "}
              Standard sedans, hatchbacks, and SUVs without start-stop systems.
            </p>
          </div>

          <div className="card-brand p-6">
            <span className="inline-block rounded-sm bg-[#FF8000]/15 border border-[#FF8000]/30 px-2.5 py-1 text-xs font-bold text-[#0B2046] mb-3">
              AGM
            </span>
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              Absorbent Glass Mat
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-3">
              Electrolyte is absorbed in fiberglass mats for high cranking power,
              vibration resistance, and deep-cycle recovery.
            </p>
            <p className="text-xs text-[#8A95A5]">
              <strong className="text-[#0B2046]">Best suited for:</strong>{" "}
              Luxury vehicles, advanced start-stop systems, regenerative
              braking, and high accessory loads.
            </p>
          </div>

          <div className="card-brand p-6">
            <span className="inline-block rounded-sm bg-[#0B2046]/10 border border-[#0B2046]/20 px-2.5 py-1 text-xs font-bold text-[#0B2046] mb-3">
              EFB
            </span>
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              Enhanced Flooded Battery
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-3">
              An upgraded wet-flooded design with reinforced plate construction
              to handle frequent engine restarts and urban traffic.
            </p>
            <p className="text-xs text-[#8A95A5]">
              <strong className="text-[#0B2046]">Best suited for:</strong>{" "}
              Entry-level start-stop vehicles and heavy daily city commuting.
            </p>
          </div>
        </div>

        {/* Configured Brands, Capacity & Warranty */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          <div className="card-brand bg-[#F4F6F9] p-6">
            <div className="flex items-center gap-2 mb-3">
              <BatteryCharging className="h-5 w-5 text-[#0072C6]" />
              <h2 className="text-base font-bold text-[#0B2046]">
                Configured Battery Brands
              </h2>
            </div>
            {brands.length > 0 ? (
              <ul className="space-y-2 text-sm text-[#0B2046]">
                {brands.map((brand) => (
                  <li key={brand.id} className="font-semibold">
                    &bull; {brand.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#1D3D73]/85">
                Multiple trusted automotive battery brands are supported based on
                vehicle compatibility. Contact us for current availability for
                your vehicle.
              </p>
            )}
          </div>

          <div className="card-brand bg-[#F4F6F9] p-6">
            <h2 className="text-base font-bold text-[#0B2046] mb-3">
              Capacity &amp; Compatibility
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              Automotive batteries range across multiple Ampere-hour (Ah)
              capacities, physical group sizes, and terminal layouts. Matching
              both the OEM capacity and chemistry (SMF vs. EFB vs. AGM) prevents
              electrical faults and premature wear.
            </p>
          </div>

          <div className="card-brand bg-[#F4F6F9] p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-[#FF8000]" />
              <h2 className="text-base font-bold text-[#0B2046]">
                Warranty Information
              </h2>
            </div>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-3">
              Every battery installed by EuroSwift is recorded with a warranty
              certificate tied to your vehicle and installation date (standard
              default coverage: {settings.default_warranty_months || 12} months,
              subject to product specification).
            </p>
            <Link
              href="/contact"
              className="text-xs font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
            >
              Contact us for warranty terms
            </Link>
          </div>
        </div>

        {/* Battery Enquiry Form */}
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold text-[#0B2046] mb-2">
            Battery Compatibility Enquiry
          </h2>
          <p className="text-sm text-[#1D3D73]/85 mb-6">
            Share your vehicle details below and our team will confirm the right
            battery specification for your car.
          </p>
          <BatteryEnquiryForm />
        </section>
      </div>
    </div>
  );
}
