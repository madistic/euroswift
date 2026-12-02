import Link from "next/link";
import { ShieldCheck, Target, Eye, HeartHandshake, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildPageMetadata({
  title: "About Us | EUROSWIFT – Auto Services Mobile",
  description:
    "Driving Convenience. Delivering Confidence. Learn about EuroSwift's mobile automotive services and roadside assistance commitment across Dubai and Sharjah.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            About EuroSwift
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            Driving Convenience.{" "}
            <span className="italic text-[#0072C6]">Delivering Confidence.</span>
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-5 text-base text-[#1D3D73]/90 leading-relaxed">
            EUROSWIFT – Auto Services Mobile is a mobile automotive services
            and roadside assistance provider serving motorists across Dubai and
            Sharjah, United Arab Emirates. Rather than requiring drivers to tow
            their vehicles to a workshop for common roadside issues, our mobile
            service units bring trained technicians, diagnostic tools, and
            replacement batteries directly to the customer&apos;s location.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <Target className="h-6 w-6 text-[#0072C6] mb-3" />
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              Our Mission
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              To deliver prompt, dependable, and transparent mobile roadside
              assistance and battery replacement services directly where
              motorists need support.
            </p>
          </div>
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <Eye className="h-6 w-6 text-[#FF8000] mb-3" />
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              Our Vision
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              To be the everyday roadside partner motorists across Dubai and
              Sharjah rely on for professional mobile automotive care.
            </p>
          </div>
          <div className="card-brand p-6 bg-[#F4F6F9]">
            <HeartHandshake className="h-6 w-6 text-[#0B2046] mb-3" />
            <h2 className="text-lg font-bold text-[#0B2046] mb-2">
              Customer Commitment
            </h2>
            <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
              Clear communication, careful vehicle handling, proper battery
              matching, and accountable service from initial request to
              completion.
            </p>
          </div>
        </div>

        <div className="rounded-md bg-[#0B2046] text-white p-8 border-l-4 border-[#FF8000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 text-[#FF8000] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold">Need Mobile Assistance Now?</h2>
              <p className="text-sm text-[#D0D7DE] mt-1">
                Request dispatch anywhere in Dubai or Sharjah.
              </p>
            </div>
          </div>
          <Link href="/request-assistance" className="btn-primary shrink-0">
            Book a Service
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
