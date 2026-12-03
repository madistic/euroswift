import type { Metadata } from "next";
import { headers } from "next/headers";
import { Inter, Montserrat, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/seo/metadata";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "EUROSWIFT – Auto Services Mobile | Roadside Assistance Dubai & Sharjah",
    template: "%s | EUROSWIFT – Auto Services Mobile",
  },
  description:
    "Fast Response. Reliable Service. Wherever You Need Us. Mobile roadside assistance and car battery replacement across Dubai and Sharjah.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const locale = headerList.get("x-locale") === "ar" ? "ar" : "en";
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${montserrat.variable} ${ibmPlexArabic.variable}`}
    >
      <body
        className={`min-h-screen bg-[#FFFFFF] text-[#0B2046] antialiased ${
          locale === "ar" ? "font-[family-name:var(--font-arabic)]" : ""
        }`}
      >
        {children}
      </body>
    </html>
  );
}
