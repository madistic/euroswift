import { notFound } from "next/navigation";
import { getPublicBusinessSettings } from "@/lib/public-settings";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { ConnectNowWidget } from "@/components/public/ConnectNowWidget";
import {
  JsonLd,
  buildLocalBusinessSchema,
  buildWebsiteSchema,
} from "@/lib/seo/structured-data";
import { isValidLocale, SUPPORTED_LOCALES } from "@/lib/i18n/config";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocalePublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const settings = await getPublicBusinessSettings();

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="flex min-h-screen flex-col">
      <JsonLd data={buildLocalBusinessSchema(settings, locale)} />
      <JsonLd data={buildWebsiteSchema(settings, locale)} />
      <PublicHeader settings={settings} locale={locale} />
      <main className="flex-1">{children}</main>
      <PublicFooter settings={settings} locale={locale} />
      <ConnectNowWidget
        whatsappNumber={settings.whatsapp_number}
        locale={locale}
      />
    </div>
  );
}
