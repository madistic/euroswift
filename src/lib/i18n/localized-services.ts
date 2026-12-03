import type { Locale } from "./config";

export interface LocalizedServiceDefinition {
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

const SERVICES_EN: LocalizedServiceDefinition[] = [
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
        question:
          "How do I know if my car battery needs replacement or just a jump start?",
        answer:
          "Our technician tests your battery voltage and health on site. If the battery can no longer hold a charge or shows weak cranking capacity, a replacement is recommended.",
      },
      {
        question: "Which battery types do you carry for modern vehicles?",
        answer:
          "We supply and install Sealed Maintenance Free (SMF), Absorbent Glass Mat (AGM), and Enhanced Flooded Battery (EFB) units depending on your vehicle requirements.",
      },
      {
        question:
          "Do you offer mobile battery replacement in both Dubai and Sharjah?",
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
    imageAlt:
      "EuroSwift roadside assistance vehicle dispatched for jump start support",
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
    coverageNote: "Available 24/7 across Dubai and Sharjah.",
    faqs: [
      {
        question:
          "Is jump-starting safe for modern vehicles with start-stop systems?",
        answer:
          "Yes, when performed with regulated, surge-protected equipment and proper terminal connection points.",
      },
      {
        question:
          "What if the car still does not stay running after a jump start?",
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
    coverageNote: "Serving stranded motorists across Dubai and Sharjah.",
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
    imageAlt:
      "EuroSwift mobile technician providing locked car access support",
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
        question:
          "Will unlocking my car damage the door frame or window?",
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

const SERVICES_AR: LocalizedServiceDefinition[] = [
  {
    slug: "battery-replacement",
    title: "تبديل بطارية السيارة",
    shortDescription:
      "فحص وتوريد وتركيب بطاريات السيارات في موقعك بدبي والشارقة مع توفر بطاريات SMF وAGM وEFB.",
    metaTitle: "تبديل بطارية السيارة المتنقل في دبي والشارقة | EUROSWIFT",
    metaDescription:
      "خدمة تبديل بطارية السيارة الطارئة في دبي والشارقة. فنيو يوروسويفت يفحصون ويركبون بطاريات SMF وAGM وEFB في موقعك مباشرة.",
    image: "/images/service-battery.jpg",
    imageAlt: "فني يوروسويفت يقوم بتبديل بطارية سيارة في الموقع",
    intro:
      "قد يؤدي تعطل بطارية السيارة أو نفادها إلى توقف مركبتك في المنزل أو العمل أو على الطريق. ترسل يوروسويفت فنيين متنقلين مجهزين بأجهزة فحص متطورة وبطاريات بديلة مباشرة إلى موقعك في دبي والشارقة.",
    howItWorks: [
      "شاركنا تفاصيل مركبتك وموقعك ووصف المشكلة عند طلب المساعدة.",
      "يصل الفني إلى موقعك ويفحص البطارية ونظام الشحن والدينامو.",
      "نقوم بتركيب بطارية SMF أو AGM أو EFB متوافقة مع مواصفات سيارتك.",
      "يتم التحقق من أقطاب التوصيل وكفاءة الشحن قبل انطلاقك.",
    ],
    benefits: [
      "تركيب متنقل في المنزل أو العمل أو المواقف أو على الطريق",
      "دعم كامل لتقنيات البطاريات SMF وAGM وEFB",
      "فحص نظام الشحن والأقطاب مشمول مع خدمة التبديل",
      "توثيق واضح للضمان لكل بطارية يتم تركيبها",
    ],
    coverageNote:
      "متوفرة في جميع المناطق السكنية والتجارية والطرق الرئيسية في دبي والشارقة.",
    faqs: [
      {
        question: "كيف أعرف إذا كانت السيارة تحتاج تبديل بطارية أم اشتراك فقط؟",
        answer:
          "يقوم الفني بفحص جهد البطارية وقدرة التشغيل في موقعك. إذا لم تعد البطارية تحتفظ بالشحن، يُنصح باستبدالها فوراً.",
      },
      {
        question: "ما هي أنواع البطاريات المتوفرة للسيارات الحديثة؟",
        answer:
          "نوفر ونركب بطاريات SMF وAGM وEFB بما يتناسب مع متطلبات مركبتك.",
      },
      {
        question: "هل تغطي الخدمة كلاً من دبي والشارقة؟",
        answer: "نعم، تعمل مركبات الخدمة المتنقلة لدينا في كل من دبي والشارقة.",
      },
    ],
  },
  {
    slug: "tyre-change",
    title: "تبديل الإطارات",
    shortDescription:
      "مساعدة فورية لتبديل الإطار المثقوب وتركيب الإطار الاحتياطي أينما كانت سيارتك.",
    metaTitle: "خدمة تبديل إطارات السيارات المتنقلة في دبي والشارقة | EUROSWIFT",
    metaDescription:
      "تعطل إطار سيارتك في دبي أو الشارقة؟ توفر يوروسويفت خدمة تبديل الإطارات المتنقلة وتركيب الإطار الاحتياطي بأمان في موقعك.",
    image: "/images/service-tyre.jpg",
    imageAlt: "فني يوروسويفت المتنقل يقوم بتبديل إطار سيارة على الطريق",
    intro:
      "قد يجعل ثقب الإطار المفاجئ متابعة القيادة أمراً غير آمن. توفر يوروسويفت خدمة تبديل الإطارات المتنقلة في دبي والشارقة لتركيب الإطار الاحتياطي بأمان دون الحاجة إلى شاحنة سحب.",
    howItWorks: [
      "أرسل موقعك ونوع سيارتك عبر نموذج طلب المساعدة أو عبر الهاتف.",
      "يتم إرسال وحدة متنقلة مجهزة برافعة هيدروليكية ومفاتيح عزم معايرة.",
      "تُفك العجلة المتضررة بأمان ويُركب الإطار الاحتياطي لسيارتك.",
      "يتم شد الصواميل بالعزم الصحيح وفحص ضغط الإطار الاحتياطي.",
    ],
    benefits: [
      "فك وتركيب آمن للإطارات على جانب الطريق",
      "رفع احترافي للسيارة وشد دقيق للصواميل",
      "تجنب السحب غير الضروري عند توفر إطار احتياطي صالح",
      "خدمة متوفرة على مدار الساعة في دبي والشارقة",
    ],
    coverageNote: "تتوفر خدمة تبديل الإطارات المتنقلة في كافة أنحاء دبي والشارقة.",
    faqs: [
      {
        question: "ما الذي يجب أن يكون جاهزاً لخدمة تبديل الإطار؟",
        answer:
          "يرجى التأكد من توفر الإطار الاحتياطي ومفتاح قفل العجلة (إن وجد في سيارتك).",
      },
      {
        question: "هل يمكنكم تقديم الخدمة في المواقف السفلية أو متعددة الطوابق؟",
        answer:
          "نعم، تصل وحداتنا المتنقلة إلى معظم مواقف المجمعات السكنية والمراكز التجارية والمكاتب.",
      },
    ],
  },
  {
    slug: "jump-start-assistance",
    title: "تشغيل السيارة بالاشتراك",
    shortDescription:
      "خدمة اشتراك بطارية آمنة ومحمية من اندفاع التيار في دبي والشارقة.",
    metaTitle: "خدمة اشتراك بطارية السيارة في دبي والشارقة | EUROSWIFT",
    metaDescription:
      "هل تحتاج إلى اشتراك بطارية في دبي أو الشارقة؟ توفر يوروسويفت خدمة تشغيل السيارة بأمان وحماية كاملة للإلكترونيات.",
    image: "/images/hero-roadside.jpg",
    imageAlt: "مركبة يوروسويفت للمساعدة على الطريق متجهة لخدمة تشغيل البطارية",
    intro:
      "ترك المصابيح مضاءة أو التوقف الطويل قد يؤدي إلى تفريغ البطارية ومنع تشغيل المحرك. توفر يوروسويفت خدمة اشتراك بطارية محمية من ارتفاع الجهد لتشغيل سيارتك بأمان دون المخاطرة بالأنظمة الإلكترونية.",
    howItWorks: [
      "اطلب خدمة الاشتراك مع تحديد الإمارة والمنطقة وتفاصيل السيارة.",
      "يصل الفني بأجهزة تشغيل متنقلة احترافية ومحمية.",
      "يتم توصيل الطاقة وفق إجراءات القطبية والحماية المعتمدة.",
      "بعد التشغيل، نفحص جهد البطارية للتأكد من استقرار الشحن.",
    ],
    benefits: [
      "أجهزة محمية من اندفاع التيار وآمنة على كمبيوتر السيارة",
      "استجابة سريعة للمواقف والمنازل والطرق",
      "فحص صادق لحالة البطارية في الموقع",
    ],
    coverageNote: "متوفرة على مدار 24 ساعة في دبي والشارقة.",
    faqs: [
      {
        question: "هل الاشتراك آمن للسيارات الحديثة المزودة بنظام Start-Stop؟",
        answer:
          "نعم، عند التنفيذ بأجهزة منظمة ومحمية ومن نقاط التوصيل الصحيحة.",
      },
      {
        question: "ماذا لو لم تستمر السيارة بالعمل بعد الاشتراك؟",
        answer:
          "إذا كانت البطارية تالفة أو مستهلكة بالكامل، يمكن للفني توفير تبديل فوري في الموقع.",
      },
    ],
  },
  {
    slug: "emergency-fuel-delivery",
    title: "توصيل الوقود الطارئ",
    shortDescription:
      "توصيل فوري للبنزين أو الديزل إلى موقعك عند نفاد الوقود في دبي أو الشارقة.",
    metaTitle: "خدمة توصيل الوقود الطارئة في دبي والشارقة | EUROSWIFT",
    metaDescription:
      "نفد الوقود من سيارتك في دبي أو الشارقة؟ توصل يوروسويفت الوقود الطارئ مباشرة إلى موقعك لتتمكن من الوصول لأقرب محطة بأمان.",
    image: "/images/hero-roadside.jpg",
    imageAlt: "وحدة يوروسويفت المتنقلة لتوصيل الوقود الطارئ",
    intro:
      "نفاد الوقود في الزحام أو الطرق غير المألوفة أمر مزعج ومرهق. توصل يوروسويفت الوقود الطارئ مباشرة إلى موقعك في دبي والشارقة لتكمل طريقك إلى أقرب محطة وقود بأمان.",
    howItWorks: [
      "حدد موقعك ونوع الوقود المطلوب (بنزين أو ديزل).",
      "تحضر الوحدة المتنقلة كمية وقود طارئة في عبوات أمان معتمدة.",
      "يتم تزويد الخزان بالوقود والتأكد من تشغيل المحرك بشكل طبيعي.",
    ],
    benefits: [
      "تجنب مخاطر السير على الطرق المزدحمة لجلب الوقود",
      "عبوات سلامة معتمدة وإجراءات تعبئة نظيفة",
      "خدمة متوفرة ليلاً ونهاراً في دبي والشارقة",
    ],
    coverageNote: "نخدم السائقين في كافة مناطق دبي والشارقة.",
    faqs: [
      {
        question: "ما هي كمية الوقود التي يتم توصيلها في الحالات الطارئة؟",
        answer:
          "نوفر كمية وقود طارئة كافية لتشغيل السيارة والوصول بأمان إلى أقرب محطة وقود.",
      },
      {
        question: "هل يجب تحديد نوع الوقود بنزين أم ديزل؟",
        answer: "نعم، يرجى تأكيد نوع وقود مركبتك بدقة عند تقديم الطلب.",
      },
    ],
  },
  {
    slug: "locked-car-access-support",
    title: "فتح السيارات المقفلة",
    shortDescription:
      "مساعدة احترافية لفتح السيارة دون إتلاف عند نسيان المفاتيح بالداخل.",
    metaTitle: "خدمة فتح السيارات المقفلة في دبي والشارقة | EUROSWIFT",
    metaDescription:
      "أُغلقت مفاتيحك داخل السيارة في دبي أو الشارقة؟ توفر يوروسويفت خدمة فتح السيارات المتنقلة بعناية ودون أي خدوش أو أضرار.",
    image: "/images/hero-roadside.jpg",
    imageAlt: "فني يوروسويفت يقدم خدمة فتح سيارة مقفلة",
    intro:
      "نسيان المفاتيح داخل السيارة أو الصندوق الخلفي قد يعطل يومك بالكامل. توفر يوروسويفت خدمة فتح السيارات المقفلة بعناية ودون إتلاف في دبي والشارقة لاستعادة الدخول دون الإضرار بالأبواب أو العوازل.",
    howItWorks: [
      "اطلب الخدمة وشاركنا طراز السيارة وسنة الصنع وموقعك.",
      "يصل الفني ويتحقق من ملكية المركبة أو التفويض في الموقع.",
      "تُستخدم أدوات فتح متخصصة غير متلفة لفتح المقصورة بأمان.",
    ],
    benefits: [
      "تقنيات فتح غير متلفة تحافظ على الطلاء والجلد والزجاج",
      "خدمة متنقلة في المنازل والمولات والمكاتب والطرق",
      "فنيون مدربون للتعامل مع مختلف أنواع المركبات",
    ],
    coverageNote:
      "متوفرة في دبي والشارقة بعد التحقق القياسي من ملكية المركبة.",
    faqs: [
      {
        question: "هل يؤدي فتح السيارة إلى تلف إطار الباب أو الزجاج؟",
        answer:
          "يستخدم فنيونا أدوات مخصصة للسيارات ووسائد حماية تمنع أي ضرر للطلاء أو الزجاج أو العوازل.",
      },
      {
        question: "هل يلزم التحقق من الملكية قبل فتح السيارة؟",
        answer:
          "نعم، لأسباب أمنية يتحقق الفني من إثبات الملكية أو التفويض قبل تنفيذ الخدمة.",
      },
    ],
  },
];

export function getServicesByLocale(locale: Locale): LocalizedServiceDefinition[] {
  return locale === "ar" ? SERVICES_AR : SERVICES_EN;
}
