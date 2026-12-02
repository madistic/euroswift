import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildPageMetadata({
  title: "Roadside Assistance & Mobile Battery Service in Sharjah | EUROSWIFT",
  description:
    "24/7 mobile roadside assistance across Sharjah: car battery replacement, tyre change, jump start, fuel delivery, and locked car access support.",
  path: "/coverage/sharjah",
  keywords: [
    "Roadside Assistance Sharjah",
    "Mobile Battery Replacement Sharjah",
  ],
});

const SHARJAH_AREAS = [
  "Al Majaz & Al Khan",
  "Al Nahda & Al Taawun",
  "Muwaileh & University City",
  "Al Qasimia & Abu Shagara",
  "Aljada & Al Zahia",
  "Industrial Areas & Corniche",
];

export default function SharjahCoveragePage() {
  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sharjah Coverage", path: "/coverage/sharjah" },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Sharjah Coverage" }]} />

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FF8000]">
            <MapPin className="h-4 w-4" />
            Service Coverage &mdash; Sharjah
          </div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            Mobile Roadside Assistance in Sharjah
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/90 leading-relaxed">
            EuroSwift provides mobile roadside assistance and car battery
            replacement across Sharjah, dispatching equipped service vehicles
            directly to homes, workplaces, parking areas, and roadsides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <h2 className="text-lg font-bold text-[#0B2046] mb-4">
              Key Sharjah Areas Served
            </h2>
            <ul className="space-y-2.5 text-sm text-[#0B2046]">
              {SHARJAH_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0072C6] shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-brand p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0B2046] mb-3">
                Available Services in Sharjah
              </h2>
              <ul className="space-y-2 text-sm text-[#1D3D73]/85 mb-6">
                <li>&bull; Mobile Car Battery Replacement (SMF, AGM, EFB)</li>
                <li>&bull; Flat Tyre Change &amp; Spare Wheel Fitting</li>
                <li>&bull; Surge-Protected Jump Start Assistance</li>
                <li>&bull; Emergency Fuel Delivery</li>
                <li>&bull; Locked Car Access Support</li>
              </ul>
            </div>
            <Link
              href="/request-assistance"
              className="btn-primary w-full py-3"
            >
              Book Assistance in Sharjah
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
