import type { MetadataRoute } from "next";
import { HOTEL_CONFIG } from "@/config/hotel";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${HOTEL_CONFIG.domain.url}/sitemap.xml`,
    host: HOTEL_CONFIG.domain.url,
  };
}
