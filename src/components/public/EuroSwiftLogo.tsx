import Image from "next/image";

interface EuroSwiftLogoProps {
  variant?: "light" | "dark";
  logoUrl?: string | null;
}

/**
 * EUROSWIFT – Auto Services Mobile primary brand logo.
 * Preserves original aspect ratio and proportions across light and dark backgrounds.
 */
export function EuroSwiftLogo({
  variant = "light",
  logoUrl,
}: EuroSwiftLogoProps) {
  const src = logoUrl || "/images/euroswift-logo.jpg";

  if (variant === "dark") {
    return (
      <div className="inline-flex items-center rounded-md bg-white px-3 py-1.5 shadow-xs shrink-0">
        <div className="relative h-12 w-28 sm:h-14 sm:w-32">
          <Image
            src={src}
            alt="EUROSWIFT – Auto Services Mobile"
            fill
            className="object-contain object-center"
            sizes="128px"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-12 w-28 sm:h-14 sm:w-32 shrink-0">
      <Image
        src={src}
        alt="EUROSWIFT – Auto Services Mobile"
        fill
        priority
        className="object-contain object-left"
        sizes="128px"
      />
    </div>
  );
}
