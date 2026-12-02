import Image from "next/image";

interface EuroSwiftLogoProps {
  variant?: "light" | "dark";
  logoUrl?: string | null;
}

/**
 * EUROSWIFT – Auto Services Mobile primary brand mark.
 * Uses configured logoUrl if provided in business_settings, otherwise renders
 * the crisp vector emblem preserving exact brand colors and proportions.
 */
export function EuroSwiftLogo({
  variant = "light",
  logoUrl,
}: EuroSwiftLogoProps) {
  if (logoUrl) {
    return (
      <div className="relative h-10 w-40 shrink-0">
        <Image
          src={logoUrl}
          alt="EUROSWIFT – Auto Services Mobile"
          fill
          className="object-contain object-left"
          sizes="160px"
        />
      </div>
    );
  }

  const primaryText = variant === "dark" ? "text-white" : "text-[#0B2046]";
  const subText = variant === "dark" ? "text-[#00A5FF]" : "text-[#0072C6]";

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none">
      <svg
        width="42"
        height="34"
        viewBox="0 0 42 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 4H39L34 11H11L6 4Z"
          fill={variant === "dark" ? "#00A5FF" : "#0B2046"}
        />
        <path
          d="M3 14H33L28.5 20.5H7.5L3 14Z"
          fill="#FF8000"
        />
        <path
          d="M0 24H27L22.5 30.5H4.5L0 24Z"
          fill={variant === "dark" ? "#8A95A5" : "#0072C6"}
        />
      </svg>
      <div className="leading-none">
        <span
          className={`block font-[family-name:var(--font-heading)] text-lg sm:text-xl font-extrabold italic tracking-tight ${primaryText}`}
        >
          EUROSWIFT
        </span>
        <span
          className={`mt-0.5 block text-[10px] font-bold uppercase tracking-[0.16em] ${subText}`}
        >
          Auto Services Mobile
        </span>
      </div>
    </div>
  );
}
