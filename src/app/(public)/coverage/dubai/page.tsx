import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildPageMetadata({
  title: "Roadside Assistance & Mobile Battery Service in Dubai | EUROSWIFT",
  description:
    "24/7 mobile roadside assistance across Dubai: emergency car battery replacement, tyre change, jump start, fuel delivery, and locked car access support.",
  path: "/coverage/dubai",
  keywords: [
    "Roadside Assistance Dubai",
    "Mobile Battery Replacement Dubai",
    "Emergency Car Battery Service Dubai",
  ],
});

const DUBAI_AREAS = [
  "Downtown Dubai & Business Bay",
  "Dubai Marina & JBR",
  "Jumeirah & Umm Suqeim",
  "Al Barsha & Al Quoz",
  "Deira & Bur Dubai",
  "JLT, Discovery Gardens & Ibn Battuta",
  "Dubai Hills, Arabian Ranches & Motor City",
  "Mirdif, Al Rashidiya & Festival City",
];

export default function DubaiCoveragePage() {
  return (
    <div className="py-12 sm:py-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Dubai Coverage", path: "/coverage/dubai" },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Dubai Coverage" }]} />

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1479D1]">
            <MapPin className="h-4 w-4" />
            Service Coverage — Dubai
          </div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101F38]">
            Mobile Roadside Assistance in Dubai
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            EuroSwift operates dedicated mobile service vehicles in Dubai to
            deliver on-location car battery replacement, jump-start assistance,
            tyre change support, emergency fuel delivery, and locked car access
            support across residential, commercial, and roadside locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="rounded-lg border border-slate-200 p-6 bg-slate-50">
            <h2 className="text-lg font-bold text-[#101F38] mb-4">
              Key Dubai Areas Served
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {DUBAI_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#1479D1] shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 p-6 bg-white flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#101F38] mb-3">
                Available Services in Dubai
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 mb-6">
                <li>&bull; Mobile Car Battery Replacement (SMF, AGM, EFB)</li>
                <li>&bull; Flat Tyre Change &amp; Spare Wheel Fitting</li>
                <li>&bull; Surge-Protected Jump Start Assistance</li>
                <li>&bull; Emergency Fuel Delivery</li>
                <li>&bull; Locked Car Access Support</li>
              </ul>
            </div>
            <Link
              href="/request-assistance"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F49A17] px-5 py-3 text-sm font-bold text-[#101F38] hover:bg-[#D9820B] transition-colors"
            >
              Request Assistance in Dubai
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
