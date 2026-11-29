"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  title: string;
  onChangeIndex: (index: number | null) => void;
}

export function Lightbox({
  images,
  activeIndex,
  title,
  onChangeIndex,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && images.length > 0;

  const close = useCallback(() => onChangeIndex(null), [onChangeIndex]);

  const showPrev = useCallback(() => {
    if (activeIndex === null || images.length === 0) return;
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  const showNext = useCallback(() => {
    if (activeIndex === null || images.length === 0) return;
    onChangeIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") showPrev();
      else if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close, showPrev, showNext]);

  if (!isOpen || activeIndex === null) return null;

  const current = images[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} Photo Viewer`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808]/95 p-4 backdrop-blur-md sm:p-8"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (delta > 45) showPrev();
        else if (delta < -45) showNext();
        touchStartX.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#F5F1E8]">
        <span>
          {current.caption ?? title} &bull; {activeIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={close}
          aria-label="Close gallery lightbox"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#C69A43]/40 text-[#F5F1E8] hover:border-[#E3C477] hover:text-[#E3C477]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative mx-auto my-4 flex h-[65vh] w-full max-w-5xl items-center justify-center">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="100vw"
          className="object-contain"
          priority
        />
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={showPrev}
          aria-label="Previous photograph"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C69A43]/35 bg-[#121212] px-5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F1E8] hover:border-[#E3C477] hover:text-[#E3C477]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Next photograph"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C69A43]/35 bg-[#121212] px-5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F1E8] hover:border-[#E3C477] hover:text-[#E3C477]"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
