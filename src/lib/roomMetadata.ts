import type { Metadata } from "next";
import {
  HOTEL_CONFIG,
  getRoomCategoryBySlug,
  type RoomCategorySlug,
} from "@/config/hotel";
import { getRoomMedia } from "./media";

export function buildRoomCategoryMetadata(slug: RoomCategorySlug): Metadata {
  const room = getRoomCategoryBySlug(slug);
  const { coverImage } = getRoomMedia(room);
  const ogImage = coverImage ?? HOTEL_CONFIG.media.heroDesktopPoster;

  return {
    title: room.seoTitle,
    description: room.seoDescription,
    alternates: {
      canonical: room.route,
    },
    openGraph: {
      title: `${room.seoTitle} | ${HOTEL_CONFIG.brand.fullName}`,
      description: room.seoDescription,
      url: room.route,
      siteName: HOTEL_CONFIG.brand.fullName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: `${room.name} at ${HOTEL_CONFIG.brand.fullName}`,
        },
      ],
    },
  };
}
