import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Wrench,
  MapPin,
  BatteryCharging,
  ShieldCheck,
  Zap,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublicBusinessSettings } from "@/lib/public-settings";
import { SERVICES_DATA } from "@/lib/services-data";

export const metadata = buildPageMetadata({
  title:
    "EUROSWIFT – Mobile Roadside Assistance & Car Battery Replacement Dubai & Sharjah",
  description:
    "Stranded on the Road? EuroSwift Is Just a Call Away. Professional 24/7 roadside assistance, mobile battery replacement, tyre change, jump start, and fuel delivery in Dubai and Sharjah.",
  path: "/",
  keywords: [
    "Roadside Assistance Dubai",
    "Mobile Battery Replacement Dubai",
    "Car Battery Replacement Dubai",
    "Roadside Assistance Sharjah",
    "Car Jump Start Dubai",
    "Tyre Change Assistance Dubai",
    "Emergency Fuel Delivery Dubai",
  ],
});

const WHY_CHOOSE = [
  {
    icon: Zap,
    title: "Quick Response",
    desc: "Mobile service units positioned to reach motorists promptly across Dubai and Sharjah.",
  },
  {
    icon: Wrench,
    title: "Professional Technicians",
    desc: "Trained automotive technicians equipped with diagnostic and roadside tools.",
  },
  {
    icon: MapPin,
    title: "Convenient Mobile Services",
    desc: "Assistance delivered directly at your home, office, parking lot, or roadside.",
  },
  {
    icon: BatteryCharging,
    title: "Reliable Battery Solutions",
    desc: "SMF, AGM, and EFB automotive batteries fitted and tested on location.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    desc: "Round-the-clock roadside support whenever unexpected vehicle issues happen.",
  },
  {
    icon: ShieldCheck,
    title: "Dubai & Sharjah Coverage",
    desc: "Dedicated mobile coverage across major communities and highways in both Emirates.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Request Assistance",
    desc: "Submit your request online or contact our dispatch line with your vehicle and issue details.",
  },
  {
    step: "02",
    title: "Share Your Location",
    desc: "Provide your Emirate, area, address, or Google Maps pin so we can route the nearest unit.",
  },
  {
    step: "03",
    title: "Technician Dispatch",
    desc: "An equipped EuroSwift mobile service vehicle and technician are assigned to your order.",
  },
  {
    step: "04",
    title: "Service at Your Location",
    desc: "We perform the battery replacement, tyre change, jump start, fuel delivery, or lockout support on site.",
  },
  {
    step: "05",
    title: "Get Back on the Road",
    desc: "Final safety and system checks are completed so you can continue your journey with confidence.",
  },
];

export default async function HomePage() {
  const settings = await getPublicBusinessSettings();
  const cleanWa = settings.whatsapp_number?.replace(/[^0-9]/g, "");

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#0B2046] text-white overflow-hidden">
        {/* Subtle automotive angled accent strip */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-0 h-full w-1/3 bg-[#1D3D73]/40 -skew-x-12 translate-x-24 pointer-events-none"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#1D3D73] border-l-4 border-[#FF8000] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFAA00] -skew-x-6">
                <span className="skew-x-6">
                  Dubai &amp; Sharjah Mobile Automotive Services
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
                Stranded on the Road?{" "}
                <span className="italic text-[#FF8000]">
                  EuroSwift Is Just a Call Away.
                </span>
              </h1>

              <p className="text-lg text-white/95 font-medium leading-relaxed">
                Your trusted partner for professional roadside assistance and
                mobile automotive services across Dubai and Sharjah.
              </p>

              <p className="text-sm sm:text-base text-[#D0D7DE] leading-relaxed max-w-2xl">
                From emergency battery replacement to tyre changes, jump-starts
                and fuel delivery, EuroSwift brings reliable automotive
                assistance directly to your location.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/request-assistance"
                  className="btn-primary px-6 py-3.5 text-sm uppercase tracking-wide"
                >
                  Book a Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-md border border-white/80 bg-white/10 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white hover:bg-white hover:text-[#0B2046] transition-colors duration-200"
                >
                  Explore Services
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#1D3D73]">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <span>24/7 Roadside Assistance</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#00A5FF] shrink-0" />
                  <span>Professional Technicians</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <span>Fast Dispatch</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border-2 border-[#1D3D73] shadow-xl">
                <Image
                  src="/images/hero-roadside.jpg"
                  alt="EuroSwift mobile roadside assistance van in Dubai"
                  fill
                  priority
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1.5 bg-[#FF8000]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose EuroSwift */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              Why Choose EuroSwift
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
              Fast Response. Reliable Service.{" "}
              <span className="italic text-[#0072C6]">Wherever You Need Us.</span>
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-brand p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F4F6F9] border border-[#D0D7DE] text-[#0072C6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2046] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#1D3D73]/85 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-[#F4F6F9] border-y border-[#D0D7DE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                Mobile Automotive Services
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
                Roadside Assistance Services
              </h2>
              <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#0B2046] transition-colors"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.slug}
                className="card-brand flex flex-col overflow-hidden group"
              >
                <div className="relative h-48 w-full bg-[#F4F6F9] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-[#0B2046] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#1D3D73]/85 leading-relaxed flex-1 mb-4">
                    {service.shortDescription}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Battery Solutions Preview */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
                Battery Solutions
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046] mb-4">
                Matched Battery Technologies for Every Vehicle
              </h2>
              <div className="mb-4 h-1 w-16 bg-[#FF8000]" />
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-6">
                Modern vehicles require the right battery chemistry for reliable
                starting and electrical stability. Our mobile units carry SMF,
                AGM, and EFB batteries tailored to standard and start-stop
                vehicles.
              </p>
              <Link
                href="/battery-solutions"
                className="btn-secondary-navy"
              >
                Explore Battery Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="card-brand p-5 bg-[#F4F6F9]">
                <span className="inline-block rounded-sm bg-[#0072C6]/10 border border-[#0072C6]/20 px-2.5 py-1 text-xs font-bold text-[#0072C6] mb-3">
                  SMF
                </span>
                <h3 className="text-base font-bold text-[#0B2046] mb-2">
                  Sealed Maintenance Free
                </h3>
                <p className="text-xs text-[#1D3D73]/85 leading-relaxed">
                  Dependable, spill-resistant batteries designed for standard
                  passenger vehicles without start-stop systems.
                </p>
              </div>
              <div className="card-brand p-5 bg-[#F4F6F9]">
                <span className="inline-block rounded-sm bg-[#FF8000]/15 border border-[#FF8000]/30 px-2.5 py-1 text-xs font-bold text-[#0B2046] mb-3">
                  AGM
                </span>
                <h3 className="text-base font-bold text-[#0B2046] mb-2">
                  Absorbent Glass Mat
                </h3>
                <p className="text-xs text-[#1D3D73]/85 leading-relaxed">
                  High-performance batteries built for vehicles with advanced
                  start-stop systems, regenerative braking, and high electrical
                  loads.
                </p>
              </div>
              <div className="card-brand p-5 bg-[#F4F6F9]">
                <span className="inline-block rounded-sm bg-[#0B2046]/10 border border-[#0B2046]/20 px-2.5 py-1 text-xs font-bold text-[#0B2046] mb-3">
                  EFB
                </span>
                <h3 className="text-base font-bold text-[#0B2046] mb-2">
                  Enhanced Flooded Battery
                </h3>
                <p className="text-xs text-[#1D3D73]/85 leading-relaxed">
                  Reinforced cycling durability engineered for entry-level
                  start-stop vehicles and frequent urban stop-and-go driving.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Coverage */}
      <section className="py-16 bg-[#F4F6F9] border-y border-[#D0D7DE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              Service Coverage
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
              Serving Motorists Across Dubai &amp; Sharjah
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-brand p-6 sm:p-8 border-t-4 border-t-[#0072C6]">
              <div className="flex items-center gap-2.5 mb-3">
                <MapPin className="h-5 w-5 text-[#0072C6]" />
                <h3 className="text-xl font-bold text-[#0B2046]">Dubai</h3>
              </div>
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-5">
                Mobile roadside assistance and emergency car battery replacement
                covering residential communities, business districts, malls, and
                major roads throughout Dubai.
              </p>
              <Link
                href="/coverage/dubai"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
              >
                View Dubai Coverage
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="card-brand p-6 sm:p-8 border-t-4 border-t-[#FF8000]">
              <div className="flex items-center gap-2.5 mb-3">
                <MapPin className="h-5 w-5 text-[#FF8000]" />
                <h3 className="text-xl font-bold text-[#0B2046]">Sharjah</h3>
              </div>
              <p className="text-sm text-[#1D3D73]/85 leading-relaxed mb-5">
                Dedicated mobile units providing battery replacement, tyre
                changes, jump-starts, fuel delivery, and vehicle access support
                across Sharjah.
              </p>
              <Link
                href="/coverage/sharjah"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072C6] hover:text-[#FF8000] transition-colors"
              >
                View Sharjah Coverage
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0072C6]">
              Simple Dispatch Process
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0B2046]">
              How EuroSwift Works
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#FF8000]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="card-brand p-5">
                <span className="inline-block bg-[#0B2046] text-[#FFAA00] text-xs font-bold px-2.5 py-1 rounded-sm mb-3 -skew-x-6">
                  <span className="inline-block skew-x-6">STEP {item.step}</span>
                </span>
                <h3 className="text-base font-bold text-[#0B2046] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1D3D73]/85 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#0B2046] text-white py-14 border-t border-[#1D3D73]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Need Roadside Assistance?{" "}
              <span className="italic text-[#FFAA00]">
                Let&apos;s Get You Moving.
              </span>
            </h2>
            <p className="mt-2 text-sm text-[#D0D7DE]">
              {settings.availability_text || "24/7 Roadside Assistance"} across
              Dubai and Sharjah.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {settings.official_phone && (
              <a
                href={`tel:${settings.official_phone.replace(/\s+/g, "")}`}
                className="btn-primary px-5 py-3"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            )}
            {cleanWa && (
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#0072C6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#00A5FF] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            )}
            <Link
              href="/request-assistance"
              className="btn-primary px-5 py-3"
            >
              Book a Service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
