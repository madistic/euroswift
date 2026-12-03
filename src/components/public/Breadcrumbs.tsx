import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function Breadcrumbs({
  items,
  locale = "en",
}: {
  items: { label: string; href?: string }[];
  locale?: Locale;
}) {
  const t = getDictionary(locale);

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#8A95A5]">
        <li>
          <Link
            href={localizePath(locale, "/")}
            className="hover:text-[#0072C6] transition-colors"
          >
            {t.nav.home}
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#8A95A5] rtl:rotate-180" />
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-[#0072C6] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#0B2046]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
