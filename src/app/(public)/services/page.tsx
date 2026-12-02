import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getPublishedComparisons } from "@/lib/service-comparisons";
import { BeforeAfterSlider } from "@/components/public/BeforeAfterSlider";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Mobile Roadside Assistance Services | EUROSWIFT Dubai & Sharjah",
  description:
    "Explore EuroSwift's mobile automotive services in Dubai and Sharjah: battery replacement, tyre change, jump start assistance, emergency fuel delivery, and locked car access support.",
  path: "/services",
});

export default async function ServicesOverviewPage() {
  const comparisons = await getPublishedComparisons();
  return (
    <div className="py-12 sm:py-16 bg-[#F4F6F9]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Services" }]} />

        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            Our Capabilities
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            Mobile Automotive &amp; Roadside Services
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/85">
            Equipped mobile units operating across Dubai and Sharjah to resolve
            common roadside breakdowns directly at your location.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.slug}
              className="card-brand flex flex-col overflow-hidden group"
            >
              <div className="relative h-52 w-full bg-[#F4F6F9] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-[#0B2046] mb-2">
                  {service.title}
                </h2>
                <p className="text-sm text-[#1D3D73]/85 leading-relaxed flex-1 mb-5">
                  {service.shortDescription}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-[#D0D7DE]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#0B2046] transition-colors"
                  >
                    Service Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/request-assistance?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-bold uppercase tracking-wider text-[#FF8000] hover:text-[#E06D00] transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {comparisons.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#D0D7DE]">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                Service Results
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
                Before &amp; After
              </h2>
              <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {comparisons.map((comp) => (
                <div key={comp.id} className="card-brand p-5 space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0072C6]">
                      {comp.service_title}
                    </span>
                    {comp.comparison_title && (
                      <h3 className="mt-1 text-lg font-bold text-[#0B2046]">
                        {comp.comparison_title}
                      </h3>
                    )}
                    {comp.description && (
                      <p className="mt-1 text-sm text-[#1D3D73]/85">
                        {comp.description}
                      </p>
                    )}
                  </div>
                  <BeforeAfterSlider
                    beforeUrl={comp.before_image_url!}
                    afterUrl={comp.after_image_url!}
                    beforeAlt={
                      comp.alt_text
                        ? `${comp.alt_text} (Before)`
                        : `${comp.service_title} before service`
                    }
                    afterAlt={
                      comp.alt_text
                        ? `${comp.alt_text} (After)`
                        : `${comp.service_title} after service`
                    }
                    beforePosition={comp.before_focal_position}
                    afterPosition={comp.after_focal_position}
                    label={`${comp.service_title} Before and After comparison`}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
