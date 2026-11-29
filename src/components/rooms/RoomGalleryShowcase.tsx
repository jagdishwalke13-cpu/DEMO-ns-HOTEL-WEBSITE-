"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { RoomGalleryPhoto } from "@/config/rooms";
import { cn } from "@/lib/utilities";
import { ImageWrapper } from "@/components/common/ImageWrapper";
import { Lightbox, type LightboxImageItem } from "@/components/common/Lightbox";

interface RoomGalleryShowcaseProps {
  photos: RoomGalleryPhoto[];
  roomName: string;
}

export function RoomGalleryShowcase({
  photos,
  roomName,
}: RoomGalleryShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(photos.map((p) => p.category)));
    return unique.length > 1 ? ["All", ...unique] : [];
  }, [photos]);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === "All") return photos;
    return photos.filter((p) => p.category === selectedCategory);
  }, [photos, selectedCategory]);

  const lightboxItems: LightboxImageItem[] = useMemo(
    () =>
      visiblePhotos.map((p) => ({
        src: p.src,
        alt: p.alt,
        caption: `${roomName} — ${p.category}`,
      })),
    [visiblePhotos, roomName]
  );

  if (photos.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <ImageWrapper src={null} alt={`${roomName} view`} aspectRatio="4/3" placeholderLabel={roomName} />
        <ImageWrapper src={null} alt={`${roomName} interior`} aspectRatio="4/3" placeholderLabel={roomName} />
        <ImageWrapper src={null} alt={`${roomName} detail`} aspectRatio="4/3" placeholderLabel={roomName} />
      </div>
    );
  }

  const featured = visiblePhotos[0];
  const supporting = visiblePhotos.slice(1, 4);

  return (
    <div className="space-y-6">
      {availableCategories.length > 0 ? (
        <div
          role="tablist"
          aria-label={`${roomName} photo categories`}
          className="flex flex-wrap gap-2"
        >
          {availableCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "min-h-[38px] rounded-[3px] border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors",
                  active
                    ? "border-[#C69A43] bg-[#C69A43] text-[#080808]"
                    : "border-[#F5F1E8]/15 bg-[#151412] text-[#F1EDE4]/80 hover:border-[#C69A43]/60 hover:text-[#FFFFFF]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Mobile: Touch-Swipeable Strip; Desktop: Asymmetric 1-Featured + Supporting Grid */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:pb-0">
        {featured ? (
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Open ${featured.alt} in fullscreen lightbox`}
            className={cn(
              "nd-image-frame group relative aspect-[4/3] w-[85vw] shrink-0 snap-center text-left sm:w-[70vw] lg:w-full",
              supporting.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
            )}
          >
            <Image
              src={featured.src}
              alt={featured.alt}
              fill
              sizes="(max-width: 1024px) 85vw, 60vw"
              className="object-cover object-center"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 bg-[#080808]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F1EDE4]">
              {featured.category}
            </span>
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[3px] bg-[#080808]/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#E3C477]">
              <Expand className="h-3 w-3" aria-hidden="true" />
              <span>View</span>
            </span>
          </button>
        ) : null}

        {supporting.length > 0 ? (
          <div
            className={cn(
              "contents lg:col-span-5 lg:grid lg:gap-5",
              supporting.length >= 3
                ? "lg:grid-cols-2"
                : supporting.length === 2
                  ? "lg:grid-cols-1"
                  : "lg:grid-cols-1"
            )}
          >
            {supporting.map((photo, idx) => (
              <button
                key={`${photo.src}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx + 1)}
                aria-label={`Open ${photo.alt} in fullscreen lightbox`}
                className={cn(
                  "nd-image-frame group relative aspect-[4/3] w-[80vw] shrink-0 snap-center text-left sm:w-[65vw] lg:w-full",
                  supporting.length >= 3 && idx === 0 && "lg:col-span-2"
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-cover object-center"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 bg-[#080808]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]">
                  {photo.category}
                </span>
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-[3px] bg-[#080808]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#E3C477]">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <Lightbox
        images={lightboxItems}
        activeIndex={lightboxIndex}
        title={roomName}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
