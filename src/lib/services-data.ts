export interface ServiceDefinition {
  slug: string;
  title: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  intro: string;
  howItWorks: string[];
  benefits: string[];
  coverageNote: string;
  faqs: { question: string; answer: string }[];
}

export const SERVICES_DATA: ServiceDefinition[] = [
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    shortDescription:
      "On-site car battery testing, supply, and installation across Dubai and Sharjah with SMF, AGM, and EFB options.",
    metaTitle: "Mobile Car Battery Replacement Dubai & Sharjah | EUROSWIFT",
    metaDescription:
      "Emergency mobile car battery replacement in Dubai and Sharjah. EuroSwift technicians test, supply, and install SMF, AGM, and EFB batteries at your location.",
    image: "/images/service-battery.jpg",
    imageAlt: "EuroSwift technician performing mobile car battery replacement",
    intro:
      "A failing or dead car battery can leave your vehicle immobilized at home, work, or on the roadside. EuroSwift dispatches mobile technicians equipped with diagnostic testers and replacement batteries directly to your location in Dubai and Sharjah.",
    howItWorks: [
      "Share your vehicle details, location, and symptoms when requesting assistance.",
      "Our technician arrives at your location and performs a battery and charging-system check.",
      "We install a compatible SMF, AGM, or EFB battery matched to your vehicle specifications.",
      "System terminals and charging output are verified before you drive away.",
    ],
    benefits: [
      "Mobile installation at your home, office, parking area, or roadside",
      "Support for SMF, AGM, and EFB battery technologies",
      "Alternator and terminal condition check included during replacement",
      "Clear warranty documentation recorded for every installed battery",
    ],
    coverageNote:
      "Available across residential communities, business districts, and major roadways in Dubai and Sharjah.",
    faqs: [
      {
        question: "How do I know if my car battery needs replacement or just a jump start?",
        answer:
          "Our technician tests your battery voltage and health on site. If the battery can no longer hold a charge or shows weak cranking capacity, a replacement is recommended.",
      },
      {
        question: "Which battery types do you carry for modern vehicles?",
        answer:
          "We supply and install Sealed Maintenance Free (SMF), Absorbent Glass Mat (AGM), and Enhanced Flooded Battery (EFB) units depending on your vehicle requirements.",
      },
      {
        question: "Do you offer mobile battery replacement in both Dubai and Sharjah?",
        answer:
          "Yes, our mobile service vehicles operate across both Dubai and Sharjah.",
      },
    ],
  },
  {
    slug: "tyre-change",
    title: "Tyre Change",
    shortDescription:
      "Mobile flat tyre assistance and spare tyre fitting wherever your vehicle is parked or stranded.",
    metaTitle: "Mobile Tyre Change Assistance Dubai & Sharjah | EUROSWIFT",
    metaDescription:
      "Stranded with a flat tyre in Dubai or Sharjah? EuroSwift provides prompt mobile tyre change assistance and spare wheel installation at your location.",
    image: "/images/service-tyre.jpg",
    imageAlt: "EuroSwift mobile technician changing a flat car tyre on the road",
    intro:
      "A sudden puncture or blowout can make continuing your journey unsafe. EuroSwift provides reliable mobile tyre change assistance in Dubai and Sharjah, helping you get your spare wheel fitted safely without needing a tow truck.",
    howItWorks: [
      "Submit your location and vehicle type through our assistance request form or by phone.",
      "A mobile unit is dispatched with hydraulic lifting equipment and calibrated torque tools.",
      "Your damaged wheel is safely removed and replaced with your vehicle's spare tyre.",
      "Lug nuts are torqued properly and tyre pressure on the spare is checked.",
    ],
    benefits: [
      "Safe roadside wheel removal and spare tyre installation",
      "Proper jack placement and calibrated lug-nut tightening",
      "Avoids unnecessary towing when a usable spare wheel is available",
      "Available 24/7 across Dubai and Sharjah",
    ],
    coverageNote:
      "Mobile tyre change support is available throughout Dubai and Sharjah.",
    faqs: [
      {
        question: "What should I have ready for a mobile tyre change?",
        answer:
          "Please ensure your vehicle's spare tyre and wheel lock key (if your vehicle uses locking lug nuts) are accessible.",
      },
      {
        question: "Can you assist in underground or multi-storey parking?",
        answer:
          "Yes, our mobile units can reach most residential, mall, and office parking areas.",
      },
    ],
  },
  {
    slug: "jump-start-assistance",
    title: "Jump Start Assistance",
    shortDescription:
      "Safe, surge-protected vehicle jump-start service for drained batteries in Dubai and Sharjah.",
    metaTitle: "Car Jump Start Assistance Dubai & Sharjah | EUROSWIFT",
    metaDescription:
      "Need a car jump start in Dubai or Sharjah? EuroSwift delivers safe, surge-protected jump-start assistance directly to your vehicle.",
    image: "/images/hero-roadside.jpg",
    imageAlt: "EuroSwift roadside assistance vehicle dispatched for jump start support",
    intro:
      "Leaving headlights on, extended parking, or sudden battery discharge can prevent your engine from cranking. EuroSwift provides controlled, surge-protected jump-start assistance to get your vehicle running safely without risking sensitive onboard electronics.",
    howItWorks: [
      "Request jump-start assistance with your exact emirate, area, and vehicle details.",
      "Our technician arrives with commercial-grade portable jump-starting equipment.",
      "Power is safely connected following manufacturer polarity and surge-protection procedures.",
      "Once started, we check basic battery voltage to confirm whether charging is stable.",
    ],
    benefits: [
      "Surge-protected equipment safe for modern vehicle ECUs and electronics",
      "Fast dispatch to parking lots, homes, and roadside locations",
      "Honest on-site check if the battery is healthy or nearing end of life",
    ],
    coverageNote:
      "Available 24/7 across Dubai and Sharjah.",
    faqs: [
      {
        question: "Is jump-starting safe for modern vehicles with start-stop systems?",
        answer:
          "Yes, when performed with regulated, surge-protected equipment and proper terminal connection points.",
      },
      {
        question: "What if the car still does not stay running after a jump start?",
        answer:
          "If the battery is completely depleted or damaged, our technician can advise on an immediate on-site battery replacement.",
      },
    ],
  },
  {
    slug: "emergency-fuel-delivery",
    title: "Emergency Fuel Delivery",
    shortDescription:
      "On-location emergency petrol or diesel delivery when you run out of fuel in Dubai or Sharjah.",
    metaTitle: "Emergency Fuel Delivery Dubai & Sharjah | EUROSWIFT",
    metaDescription:
      "Ran out of fuel in Dubai or Sharjah? EuroSwift delivers emergency fuel directly to your vehicle so you can reach the nearest fuel station safely.",
    image: "/images/hero-roadside.jpg",
    imageAlt: "EuroSwift mobile roadside unit for emergency fuel delivery",
    intro:
      "Running out of fuel in heavy traffic or unfamiliar areas is stressful and inconvenient. EuroSwift delivers emergency fuel directly to your location in Dubai and Sharjah so you can safely resume your drive to the nearest station.",
    howItWorks: [
      "Tell us your location and whether your vehicle requires petrol or diesel.",
      "A mobile roadside unit brings an emergency supply of fuel in approved safety containers.",
      "Fuel is safely added to your tank and the vehicle is checked for normal startup.",
    ],
    benefits: [
      "Eliminates the risk of walking along busy roads for fuel",
      "Approved safety containers and clean refueling procedures",
      "Available day and night across Dubai and Sharjah",
    ],
    coverageNote:
      "Serving stranded motorists across Dubai and Sharjah.",
    faqs: [
      {
        question: "How much fuel is delivered in an emergency callout?",
        answer:
          "We deliver sufficient emergency fuel to allow your vehicle to start and reach the nearest petrol station safely.",
      },
      {
        question: "Do I need to specify petrol or diesel?",
        answer:
          "Yes, please confirm your vehicle's exact fuel type when submitting your assistance request.",
      },
    ],
  },
  {
    slug: "locked-car-access-support",
    title: "Locked Car Access Support",
    shortDescription:
      "Non-destructive mobile car lockout assistance when keys are locked inside your vehicle.",
    metaTitle: "Locked Car Access Support Dubai & Sharjah | EUROSWIFT",
    metaDescription:
      "Locked your keys inside your car in Dubai or Sharjah? EuroSwift provides careful, non-destructive mobile vehicle access support.",
    image: "/images/hero-roadside.jpg",
    imageAlt: "EuroSwift mobile technician providing locked car access support",
    intro:
      "Accidentally locking your keys inside your vehicle or trunk can disrupt your entire day. EuroSwift provides careful, non-destructive locked car access support across Dubai and Sharjah to help you regain entry without damaging your doors or weatherstripping.",
    howItWorks: [
      "Request assistance and share your vehicle make, model, and location.",
      "Our technician arrives and verifies vehicle ownership/authorization on site.",
      "Specialized non-destructive automotive entry tools are used to unlock the cabin.",
    ],
    benefits: [
      "Non-destructive entry techniques designed to protect paintwork and seals",
      "Mobile service at homes, malls, offices, and roadside locations",
      "Trained technicians handling a wide range of passenger vehicles",
    ],
    coverageNote:
      "Available across Dubai and Sharjah subject to standard ownership verification.",
    faqs: [
      {
        question: "Will unlocking my car damage the door frame or window?",
        answer:
          "Our technicians use dedicated automotive entry tools and protective wedges designed to avoid damage to paint, glass, or door seals.",
      },
      {
        question: "Is verification required before unlocking a vehicle?",
        answer:
          "Yes, for security purposes, our technician will verify ownership or authorization before performing vehicle entry.",
      },
    ],
  },
];
