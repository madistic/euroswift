import Link from "next/link";
import { ShieldCheck, Target, Eye, HeartHandshake } from "lucide-react";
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
    <div className="py-12 sm:py-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1479D1]">
            About EuroSwift
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101F38]">
            Driving Convenience. Delivering Confidence.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            EUROSWIFT – Auto Services Mobile is a mobile automotive services
            and roadside assistance provider serving motorists across Dubai and
            Sharjah, United Arab Emirates. Rather than requiring drivers to tow
            their vehicles to a workshop for common roadside issues, our mobile
            service units bring trained technicians, diagnostic tools, and
            replacement batteries directly to the customer&apos;s location.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="rounded-lg border border-slate-200 p-6 bg-slate-50">
            <Target className="h-6 w-6 text-[#1479D1] mb-3" />
            <h2 className="text-lg font-bold text-[#101F38] mb-2">
              Our Mission
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To deliver prompt, dependable, and transparent mobile roadside
              assistance and battery replacement services directly where
              motorists need support.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-6 bg-slate-50">
            <Eye className="h-6 w-6 text-[#F49A17] mb-3" />
            <h2 className="text-lg font-bold text-[#101F38] mb-2">
              Our Vision
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To be the everyday roadside partner motorists across Dubai and
              Sharjah rely on for professional mobile automotive care.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-6 bg-slate-50">
            <HeartHandshake className="h-6 w-6 text-[#101F38] mb-3" />
            <h2 className="text-lg font-bold text-[#101F38] mb-2">
              Customer Commitment
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Clear communication, careful vehicle handling, proper battery
              matching, and accountable service from initial request to
              completion.
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-[#101F38] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 text-[#F49A17] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold">Need Mobile Assistance Now?</h2>
              <p className="text-sm text-slate-300 mt-1">
                Request dispatch anywhere in Dubai or Sharjah.
              </p>
            </div>
          </div>
          <Link
            href="/request-assistance"
            className="shrink-0 rounded-md bg-[#F49A17] px-5 py-2.5 text-sm font-bold text-[#101F38] hover:bg-[#D9820B] transition-colors"
          >
            Request Assistance
          </Link>
        </div>
      </div>
    </div>
  );
}
