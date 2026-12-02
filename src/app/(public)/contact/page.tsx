import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublicBusinessSettings } from "@/lib/public-settings";
import { ContactForm } from "@/components/public/ContactForm";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { JsonLd, buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Contact Us | EUROSWIFT – Auto Services Mobile",
  description:
    "Contact EuroSwift for mobile roadside assistance and car battery services in Dubai and Sharjah.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getPublicBusinessSettings();
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");

  return (
    <div className="py-12 sm:py-16 bg-[#FFFFFF]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />

        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
            Get in Touch
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B2046]">
            Contact EuroSwift
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          <p className="mt-4 text-base text-[#1D3D73]/85">
            Reach out for roadside assistance enquiries, battery compatibility
            questions, or general support across Dubai and Sharjah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="card-brand bg-[#F4F6F9] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#0072C6] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    Official Phone
                  </h2>
                  {settings.official_phone ? (
                    <a
                      href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                      className="text-base font-semibold text-[#0B2046] hover:text-[#0072C6]"
                    >
                      {settings.official_phone}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8A95A5]">
                      Pending configuration in Admin Settings
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-[#FF8000] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    Official WhatsApp
                  </h2>
                  {cleanWa ? (
                    <a
                      href={`https://wa.me/${cleanWa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#0B2046] hover:text-[#0072C6]"
                    >
                      {settings.whatsapp_number}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8A95A5]">
                      Pending configuration in Admin Settings
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#0072C6] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    Email Address
                  </h2>
                  {settings.business_email ? (
                    <a
                      href={`mailto:${settings.business_email}`}
                      className="text-base font-semibold text-[#0B2046] hover:text-[#0072C6]"
                    >
                      {settings.business_email}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8A95A5]">
                      Pending configuration in Admin Settings
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#0B2046] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    Coverage Areas
                  </h2>
                  <p className="text-sm font-medium text-[#0B2046]">
                    Dubai &amp; Sharjah, United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#0072C6] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#8A95A5]">
                    Availability
                  </h2>
                  <p className="text-sm font-medium text-[#0B2046]">
                    {settings.availability_text || "24/7 Roadside Assistance"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
