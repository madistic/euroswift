import Link from "next/link";
import { headers } from "next/headers";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizePath } from "@/lib/i18n/config";

export default async function NotFound() {
  const headerList = await headers();
  const locale = headerList.get("x-locale") === "ar" ? "ar" : "en";
  const dict = getDictionary(locale);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F6F9] px-4">
      <div className="card-brand max-w-md w-full p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-[#0B2046] text-[#FF8000]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-[#0B2046] mb-2">
          {dict.notFound.title}
        </h1>
        <p className="text-sm text-[#1D3D73]/85 mb-6">{dict.notFound.desc}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={localizePath(locale, "/")} className="btn-secondary-navy">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {dict.notFound.backHome}
          </Link>
          <Link
            href={localizePath(locale, "/request-assistance")}
            className="btn-primary"
          >
            {dict.nav.bookService}
          </Link>
        </div>
      </div>
    </main>
  );
}
