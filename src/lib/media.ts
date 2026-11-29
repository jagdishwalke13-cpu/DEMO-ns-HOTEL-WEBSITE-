import fs from "node:fs";
import path from "node:path";
import { HOTEL_CONFIG, type RoomCategoryData } from "@/config/hotel";
import type { RoomGalleryPhoto } from "@/config/rooms";

export interface HeroMediaAvailability {
  logoAvailable: boolean;
  desktopVideoAvailable: boolean;
  mobileVideoAvailable: boolean;
  desktopPosterAvailable: boolean;
  mobilePosterAvailable: boolean;
}

export interface GalleryPhotoEntry {
  id: string;
  src: string;
  alt: string;
  categoryId: string;
  categoryLabel: string;
}

export interface GalleryCategoryStatus {
  id: string;
  label: string;
  directory: string | null;
  count: number;
}

const IMAGE_EXTENSIONS = new Set([".webp", ".jpg", ".jpeg", ".png", ".avif"]);

function publicAssetExists(publicUrlPath: string): boolean {
  const relative = publicUrlPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relative);
  return fs.existsSync(fullPath);
}

export function getHeroMediaAvailability(): HeroMediaAvailability {
  const { media } = HOTEL_CONFIG;
  return {
    logoAvailable: publicAssetExists(media.logoPath),
    desktopVideoAvailable: publicAssetExists(media.heroDesktopVideo),
    mobileVideoAvailable: publicAssetExists(media.heroMobileVideo),
    desktopPosterAvailable: publicAssetExists(media.heroDesktopPoster),
    mobilePosterAvailable: publicAssetExists(media.heroMobilePoster),
  };
}

export function getDirectoryImages(publicDirPath: string): string[] {
  const relative = publicDirPath.replace(/^\/+/, "");
  const fullDir = path.join(process.cwd(), "public", relative);
  if (!fs.existsSync(fullDir)) return [];

  const entries = fs.readdirSync(fullDir, { withFileTypes: true });
  return entries
    .filter(
      (entry) =>
        entry.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => `${publicDirPath.replace(/\/+$/, "")}/${entry.name}`);
}

export function getRoomMedia(room: RoomCategoryData): {
  coverImage: string | null;
  coverIsPreview: boolean;
  gallery: RoomGalleryPhoto[];
} {
  const directoryImages = getDirectoryImages(room.assetDirectory);
  const configuredBySrc = new Map(
    room.gallery.map((item) => [item.src, item])
  );

  // Newly added real photos in the directory take precedence before configured placeholders
  const extraRealPhotos: RoomGalleryPhoto[] = directoryImages
    .filter((src) => !configuredBySrc.has(src))
    .map((src, idx) => ({
      src,
      alt: `${room.name} photograph ${idx + 1} at ${HOTEL_CONFIG.brand.fullName}`,
      category: "Full Room View",
    }));

  const configuredPresent: RoomGalleryPhoto[] = room.gallery.filter((item) =>
    publicAssetExists(item.src)
  );

  const gallery =
    extraRealPhotos.length > 0
      ? [...extraRealPhotos, ...configuredPresent]
      : configuredPresent;

  const coverPhotoSrc =
    room.coverImage && publicAssetExists(room.coverImage)
      ? room.coverImage
      : gallery[0]?.src ?? null;

  return {
    coverImage: coverPhotoSrc,
    coverIsPreview: false,
    gallery,
  };
}

export function getFullGallerySnapshot(): {
  photos: GalleryPhotoEntry[];
  categoryCounts: GalleryCategoryStatus[];
  videos: Array<{
    id: string;
    title: string;
    aspectLabel: string;
    src: string;
    poster: string | null;
  }>;
} {
  const photos: GalleryPhotoEntry[] = [];
  const categoryCounts: GalleryCategoryStatus[] = [];

  for (const cat of HOTEL_CONFIG.fullGalleryCategories) {
    if (!cat.assetDirectory) continue;
    const files = getDirectoryImages(cat.assetDirectory);
    categoryCounts.push({
      id: cat.id,
      label: cat.label,
      directory: cat.assetDirectory,
      count: files.length,
    });
    files.forEach((src, index) => {
      photos.push({
        id: `${cat.id}-${index}`,
        src,
        alt: `${HOTEL_CONFIG.brand.fullName} — ${cat.label} photograph ${index + 1}`,
        categoryId: cat.id,
        categoryLabel: cat.label,
      });
    });
  }

  const availability = getHeroMediaAvailability();
  const videos: Array<{
    id: string;
    title: string;
    aspectLabel: string;
    src: string;
    poster: string | null;
  }> = [];

  if (availability.desktopVideoAvailable) {
    videos.push({
      id: "hero-desktop-video",
      title: "ND Suites Architectural Tour (Widescreen)",
      aspectLabel: "16:9 Landscape",
      src: HOTEL_CONFIG.media.heroDesktopVideo,
      poster: availability.desktopPosterAvailable
        ? HOTEL_CONFIG.media.heroDesktopPoster
        : null,
    });
  }
  if (availability.mobileVideoAvailable) {
    videos.push({
      id: "hero-mobile-video",
      title: "ND Suites Entrance Walkthrough (Vertical)",
      aspectLabel: "9:16 Portrait",
      src: HOTEL_CONFIG.media.heroMobileVideo,
      poster: availability.mobilePosterAvailable
        ? HOTEL_CONFIG.media.heroMobilePoster
        : null,
    });
  }

  return { photos, categoryCounts, videos };
}
