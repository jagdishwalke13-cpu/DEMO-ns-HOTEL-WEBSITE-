"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { ImageWrapper } from "./ImageWrapper";
import { Lightbox, type LightboxImageItem } from "./Lightbox";

interface ImageGalleryProps {
  images: LightboxImageItem[];
  title: string;
  emptyPlaceholderLabels?: string[];
}

export function ImageGallery({
  images,
  title,
  emptyPlaceholderLabels = [
    `${title} Photography Pending`,
    `${title} Interior View Pending`,
    `${title} Detail View Pending`,
  ],
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {emptyPlaceholderLabels.map((label, idx) => (
          <ImageWrapper
            key={`${label}-${idx}`}
            src={null}
            alt={`${title} placeholder ${idx + 1}`}
            aspectRatio="4/3"
            placeholderLabel={label}
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((item, index) => (
          <button
            key={`${item.src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open ${item.alt} in fullscreen lightbox`}
            className="nd-image-frame group relative aspect-[4/3] w-full text-left focus-visible:outline-2 focus-visible:outline-[#E3C477]"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center"
            />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[2px] border border-[#C69A43]/40 bg-[#080808]/80 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]">
              <Expand className="h-3 w-3 text-[#C69A43]" aria-hidden="true" />
              <span>View</span>
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        title={title}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
