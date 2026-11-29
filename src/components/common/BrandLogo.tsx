import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/config/hotel";
import { cn } from "@/lib/utilities";

interface BrandLogoProps {
  logoAvailable?: boolean;
  size?: "compact" | "standard" | "footer";
  showWordmark?: boolean;
  className?: string;
}

const MARK_DIMENSIONS: Record<"compact" | "standard" | "footer", number> = {
  compact: 40,
  standard: 48,
  footer: 72,
};

export function BrandLogo({
  logoAvailable = true,
  size = "standard",
  showWordmark = true,
  className,
}: BrandLogoProps) {
  const dimension = MARK_DIMENSIONS[size];

  return (
    <Link
      href="/#hero"
      aria-label={`${HOTEL_CONFIG.brand.fullName} — Return to top`}
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#E3C477]",
        className
      )}
    >
      {logoAvailable ? (
        <div
          className="relative shrink-0 overflow-hidden rounded-[2px] border border-[#C69A43]/30 bg-[#080808]"
          style={{ width: dimension, height: dimension }}
        >
          <Image
            src={HOTEL_CONFIG.media.logoPath}
            alt={`${HOTEL_CONFIG.brand.fullName} official emblem`}
            fill
            sizes={`${dimension}px`}
            priority
            className="object-contain p-0.5 mix-blend-lighten"
          />
        </div>
      ) : (
        <div
          className="flex shrink-0 items-center justify-center rounded-[2px] border border-[#C69A43]/50 bg-[#080808] font-serif text-base font-semibold tracking-wider text-[#C69A43]"
          style={{ width: dimension, height: dimension }}
        >
          ND
        </div>
      )}

      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-base font-semibold tracking-[0.13em] text-[#FFFFFF] transition-colors group-hover:text-[#E3C477] sm:text-xl sm:tracking-[0.16em]">
            {HOTEL_CONFIG.brand.shortName}
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#C69A43] sm:text-[10px] sm:tracking-[0.26em]">
            by Sagar
          </span>
        </span>
      ) : null}
    </Link>
  );
}
