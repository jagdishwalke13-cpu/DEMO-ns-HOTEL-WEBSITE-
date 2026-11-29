import type { Metadata } from "next";
import { HOTEL_CONFIG } from "@/config/hotel";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = HOTEL_CONFIG.media.heroDesktopPoster,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${title} | ${HOTEL_CONFIG.brand.fullName}`,
      description,
      url: path,
      siteName: HOTEL_CONFIG.brand.fullName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: `${title} — ${HOTEL_CONFIG.brand.fullName}`,
        },
      ],
    },
  };
}
