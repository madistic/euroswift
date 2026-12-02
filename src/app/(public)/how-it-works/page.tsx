import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildPageMetadata({
  title: "How It Works | EUROSWIFT – Mobile Roadside Assistance",
  description:
    "See how EuroSwift delivers fast mobile roadside assistance in 5 clear steps across Dubai and Sharjah.",
  path: "/how-it-works",
});

const STEPS = [
  {
    number: "01",
    title: "Request Assistance",
    detail:
      "Submit your vehicle details and required service through our Request Assistance form or contact our dispatch team.",
  },
  {
    number: "02",
    title: "Share Your Location",
    detail:
      "Provide your Emirate (Dubai or Sharjah), area, address, and optional Google Maps pin for accurate routing.",
  },
  {
    number: "03",
    title: "Technician Dispatch",
    detail:
      "Our operations team assigns an available mobile service vehicle and technician equipped for your specific issue.",
  },
  {
    number: "04",
    title: "Service at Your Location",
    detail:
      "Our technician completes the battery replacement, tyre change, jump start, fuel delivery, or lockout support on site.",
  },
  {
    number: "05",
    title: "Get Back on the Road",
    detail:
      "We verify system operation and record warranty details (for battery installations) before you drive away.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F4F6F9]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How It Works", path: "/how-it-works" },
        ])}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "How It Works" }]} />

        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            Service Process
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            How EuroSwift Mobile Assistance Works
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
        </div>

        <div className="space-y-4 mb-10">
          {STEPS.map((s) => (
            <div
              key={s.number}
              className="card-brand flex items-start gap-5 p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0B2046] text-sm font-bold text-[#FFAA00] -skew-x-6">
                <span className="skew-x-6">{s.number}</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0B2046] mb-1">
                  {s.title}
                </h2>
                <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
                  {s.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Link href="/request-assistance" className="btn-primary px-6 py-3">
          Book a Service Now
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
