import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#8A95A5]">
        <li>
          <Link href="/" className="hover:text-[#0072C6] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#8A95A5]" />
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
