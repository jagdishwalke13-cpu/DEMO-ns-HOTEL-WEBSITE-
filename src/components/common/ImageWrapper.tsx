import Image from "next/image";
import { cn } from "@/lib/utilities";

type AspectRatio = "16/9" | "4/3" | "3/2" | "1/1" | "9/16";

interface ImageWrapperProps {
  src?: string | null;
  alt: string;
  aspectRatio?: AspectRatio;
  sizes?: string;
  priority?: boolean;
  placeholderLabel?: string;
  className?: string;
  imageClassName?: string;
}

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "9/16": "aspect-[9/16]",
};

export function ImageWrapper({
  src,
  alt,
  aspectRatio = "4/3",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  placeholderLabel = "Photography Pending Client Delivery",
  className,
  imageClassName,
}: ImageWrapperProps) {
  return (
    <div
      className={cn(
        "nd-image-frame w-full",
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover object-center", imageClassName)}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#141414] px-6 text-center"
          role="img"
          aria-label={alt}
        >
          <span className="h-px w-8 bg-[#C69A43]/60" aria-hidden="true" />
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C69A43]">
            ND Suites by Sagar
          </p>
          <p className="max-w-xs text-xs text-[#F5F1E8]/60">
            {placeholderLabel}
          </p>
        </div>
      )}
    </div>
  );
}
