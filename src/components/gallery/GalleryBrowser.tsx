"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand, Film, ImageOff } from "lucide-react";
import type {
  GalleryCategoryStatus,
  GalleryPhotoEntry,
} from "@/lib/media";
import { cn } from "@/lib/utilities";
import { Lightbox, type LightboxImageItem } from "@/components/common/Lightbox";

interface GalleryBrowserProps {
  photos: GalleryPhotoEntry[];
  categoryCounts: GalleryCategoryStatus[];
  videos: Array<{
    id: string;
    title: string;
    aspectLabel: string;
    src: string;
    poster: string | null;
  }>;
}

export function GalleryBrowser({
  photos,
  categoryCounts,
  videos,
}: GalleryBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = useMemo(
    () => [
      { id: "all", label: "All", count: photos.length },
      ...categoryCounts.map((c) => ({
        id: c.id,
        label: c.label,
        count: c.count,
      })),
    ],
    [photos.length, categoryCounts]
  );

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "all") return photos;
    return photos.filter((p) => p.categoryId === selectedCategory);
  }, [photos, selectedCategory]);

  const lightboxItems: LightboxImageItem[] = useMemo(
    () =>
      filteredPhotos.map((p) => ({
        src: p.src,
        alt: p.alt,
        caption: p.categoryLabel,
      })),
    [filteredPhotos]
  );

  const pendingCategories = useMemo(() => {
    if (selectedCategory === "all") {
      return categoryCounts.filter((c) => c.count === 0);
    }
    return categoryCounts.filter(
      (c) => c.id === selectedCategory && c.count === 0
    );
  }, [categoryCounts, selectedCategory]);

  return (
    <div className="space-y-16">
      {/* Photo Filter Tabs */}
      <div className="space-y-8">
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(tab.id);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                  isActive
                    ? "border-[#C69A43] bg-[#C69A43] text-[#080808]"
                    : "border-[#F5F1E8]/15 bg-[#121212] text-[#F5F1E8]/80 hover:border-[#C69A43]/60 hover:text-[#E3C477]"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "text-[10px]",
                    isActive ? "text-[#080808]/80" : "text-[#C69A43]"
                  )}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Genuine Photos Masonry Grid */}
        {filteredPhotos.length > 0 ? (
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open ${photo.alt} in fullscreen lightbox`}
                className="nd-image-frame group relative block w-full break-inside-avoid overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#E3C477]"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between bg-[#101010] px-4 py-3 text-xs">
                  <span className="text-[#F5F1E8]">{photo.categoryLabel}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#C69A43]">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {/* Honest Empty Asset Placeholders for Categories Pending Real Photographs */}
        {pendingCategories.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pendingCategories.map((cat) => (
              <div
                key={cat.id}
                className="nd-card flex aspect-[4/3] flex-col items-center justify-center gap-2.5 border-[#F5F1E8]/12 bg-[#111111] p-6 text-center"
              >
                <ImageOff
                  className="h-5 w-5 text-[#C69A43]/60"
                  aria-hidden="true"
                />
                <p className="font-serif text-xl text-[#FFFFFF]">{cat.label}</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C69A43]">
                  Photography Coming Soon
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {/* Approved Hotel Videos */}
      {videos.length > 0 ? (
        <div className="space-y-6 border-t border-[#F5F1E8]/10 pt-14">
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
            <Film className="h-4 w-4" aria-hidden="true" />
            <span>Approved Property Videos</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {videos.map((vid) => (
              <article key={vid.id} className="nd-card overflow-hidden p-4 sm:p-5">
                <div className="relative aspect-video w-full overflow-hidden rounded-[2px] bg-[#080808]">
                  <video
                    src={vid.src}
                    poster={vid.poster ?? undefined}
                    controls
                    preload="metadata"
                    playsInline
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <h3 className="font-serif text-xl text-[#FFFFFF]">
                    {vid.title}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#C69A43]">
                    {vid.aspectLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <Lightbox
        images={lightboxItems}
        activeIndex={lightboxIndex}
        title="ND Suites Gallery"
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
