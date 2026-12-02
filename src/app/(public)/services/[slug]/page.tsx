import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) notFound();

  const siteUrl = getSiteUrl();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "AutomotiveBusiness",
      name: "EUROSWIFT – Auto Services Mobile",
      url: siteUrl,
    },
    areaServed: ["Dubai", "Sharjah"],
    url: `${siteUrl}/services/${service.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1479D1]">
              Mobile Service
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101F38]">
              {service.title} in Dubai &amp; Sharjah
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {service.intro}
            </p>
            <div className="mt-6">
              <Link
                href={`/request-assistance?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#F49A17] px-6 py-3 text-sm font-bold text-[#101F38] hover:bg-[#D9820B] transition-colors"
              >
                Request {service.title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <section className="rounded-lg border border-slate-200 p-6 bg-slate-50">
            <h2 className="text-xl font-bold text-[#101F38] mb-4">
              How the Service Works
            </h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#101F38] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-lg border border-slate-200 p-6 bg-white">
            <h2 className="text-xl font-bold text-[#101F38] mb-4">
              Key Benefits
            </h2>
            <ul className="space-y-3">
              {service.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1479D1] mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600">
              <MapPin className="h-4 w-4 text-[#F49A17] shrink-0 mt-0.5" />
              <span>{service.coverageNote}</span>
            </div>
          </section>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#101F38] mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <h3 className="text-base font-bold text-[#101F38] mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
