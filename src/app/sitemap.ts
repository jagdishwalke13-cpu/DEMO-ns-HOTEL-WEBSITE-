import type { MetadataRoute } from "next";
import { HOTEL_CONFIG } from "@/config/hotel";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = HOTEL_CONFIG.domain.url;

  const roomRoutes: MetadataRoute.Sitemap =
    HOTEL_CONFIG.inventory.categories.map((room) => ({
      url: `${baseUrl}${room.route}`,
      lastModified: "2026-11-28",
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const coreRoutes: MetadataRoute.Sitemap = [
    { path: "/rooms", priority: 0.9 },
    { path: "/dining", priority: 0.85 },
    { path: "/meetings-events", priority: 0.85 },
    { path: "/gallery", priority: 0.8 },
    { path: "/about", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/book-now", priority: 0.9 },
  ].map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: "2026-11-28",
    changeFrequency: "monthly",
    priority,
  }));

  return [
    {
      url: baseUrl,
      lastModified: "2026-11-28",
      changeFrequency: "monthly",
      priority: 1,
    },
    ...coreRoutes,
    ...roomRoutes,
  ];
}
