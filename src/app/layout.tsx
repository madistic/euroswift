import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "EUROSWIFT – Auto Services Mobile | Roadside Assistance Dubai & Sharjah",
    template: "%s | EUROSWIFT – Auto Services Mobile",
  },
  description:
    "Fast Response. Reliable Service. Wherever You Need Us. Mobile roadside assistance and car battery replacement across Dubai and Sharjah.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-[#FFFFFF] text-[#0B2046] antialiased">
        {children}
      </body>
    </html>
  );
}
