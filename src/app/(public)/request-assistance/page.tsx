import { buildPageMetadata } from "@/lib/seo/metadata";
import { getActiveBatteryBrands } from "@/lib/public-settings";
import { AssistanceRequestForm } from "@/components/public/AssistanceRequestForm";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Request Roadside Assistance | EUROSWIFT Dubai & Sharjah",
  description:
    "Submit a mobile roadside assistance request for battery replacement, tyre change, jump start, fuel delivery, or locked car access in Dubai and Sharjah.",
  path: "/request-assistance",
});

export default async function RequestAssistancePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [brands, params] = await Promise.all([
    getActiveBatteryBrands(),
    searchParams,
  ]);

  const validServices = [
    "Battery Replacement",
    "Tyre Change",
    "Jump Start Assistance",
    "Emergency Fuel Delivery",
    "Locked Car Access Support",
  ];

  const defaultService =
    params.service && validServices.includes(params.service)
      ? params.service
      : "Battery Replacement";

  return (
    <div className="py-12 sm:py-16 bg-[#F4F6F9]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Request Assistance", path: "/request-assistance" },
        ])}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Request Assistance" }]} />

        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            24/7 Mobile Dispatch
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            Request Roadside Assistance
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-sm sm:text-base text-[#1D3D73]/85">
            Provide your location and vehicle details below. Your request is
            logged directly with our dispatch team in Dubai &amp; Sharjah.
          </p>
        </div>

        <AssistanceRequestForm
          brands={brands}
          defaultService={defaultService}
        />
      </div>
    </div>
  );
}
