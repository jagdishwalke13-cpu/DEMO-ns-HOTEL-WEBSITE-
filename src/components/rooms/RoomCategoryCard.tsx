import Link from "next/link";
import { ArrowRight, BedDouble } from "lucide-react";
import type { RoomCategoryData } from "@/config/hotel";
import { cn } from "@/lib/utilities";
import { ImageWrapper } from "@/components/common/ImageWrapper";

interface RoomCategoryCardProps {
  room: RoomCategoryData;
  index: number;
  previewImage?: string | null;
  isConceptualPreview?: boolean;
  showImage?: boolean;
  compact?: boolean;
  variant?: "dark" | "ivory";
}

export function RoomCategoryCard({
  room,
  index,
  previewImage = null,
  showImage = true,
  compact = false,
  variant = "dark",
}: RoomCategoryCardProps) {
  const isIvory = variant === "ivory";

  return (
    <article
      className={cn(
        "group flex flex-col justify-between overflow-hidden rounded-[3px] border transition-colors duration-300",
        isIvory
          ? "border-[#DDD5C7] bg-[#FFFFFF] hover:border-[#C69A43]"
          : "nd-card"
      )}
    >
      <div>
        {showImage ? (
          <Link
            href={room.route}
            className={cn(
              "relative block border-b focus-visible:outline-2 focus-visible:outline-[#E3C477]",
              isIvory ? "border-[#DDD5C7]" : "border-[#F5F1E8]/10"
            )}
          >
            <ImageWrapper
              src={previewImage}
              alt={`${room.name} at ND Suites by Sagar`}
              aspectRatio="4/3"
              placeholderLabel={room.name}
              className="border-0"
            />
            <span className="pointer-events-none absolute top-3 right-3 bg-[#080808]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E3C477]">
              {room.quantity} {room.quantity === 1 ? "Room" : "Rooms"}
            </span>
          </Link>
        ) : null}

        <div className="p-6 sm:p-7">
          <div
            className={cn(
              "flex items-center justify-between border-b pb-3.5",
              isIvory ? "border-[#DDD5C7]" : "border-[#F5F1E8]/10"
            )}
          >
            <span className="text-xs font-medium tracking-[0.2em] text-[#C69A43]">
              0{index + 1}
            </span>
            <BedDouble
              className="h-4 w-4 text-[#C69A43]"
              aria-hidden="true"
            />
          </div>

          <h3
            className={cn(
              "mt-4 font-serif text-2xl font-medium leading-tight",
              isIvory ? "text-[#151412]" : "text-[#FFFFFF]"
            )}
          >
            <Link
              href={room.route}
              className={cn(
                "transition-colors",
                isIvory ? "hover:text-[#9A7426]" : "hover:text-[#E3C477]"
              )}
            >
              {room.name}
            </Link>
          </h3>

          <p
            className={cn(
              "mt-1.5 text-xs font-semibold uppercase tracking-[0.16em]",
              isIvory ? "text-[#40352B]" : "text-[#E3C477]"
            )}
          >
            {room.quantity} {room.quantity === 1 ? "Room" : "Rooms"} on Property
          </p>

          {!compact ? (
            <p
              className={cn(
                "mt-3 text-sm leading-relaxed",
                isIvory ? "text-[#40352B]" : "text-[#F5F1E8]/75"
              )}
            >
              {room.shortDescription}
            </p>
          ) : null}

          {room.price !== null ? (
            <p
              className={cn(
                "mt-3 text-xs font-medium uppercase tracking-[0.16em]",
                isIvory ? "text-[#151412]" : "text-[#FFFFFF]"
              )}
            >
              From ₹{room.price.toLocaleString("en-IN")} / night
            </p>
          ) : null}
        </div>
      </div>

      <div
        className={cn(
          "flex flex-col gap-2.5 border-t p-5 sm:p-6",
          isIvory ? "border-[#DDD5C7]" : "border-[#F5F1E8]/10"
        )}
      >
        <Link
          href={room.route}
          className={cn(
            "nd-btn min-h-[44px] w-full justify-between px-5 py-2.5 text-[11px] tracking-[0.16em]",
            isIvory
              ? "border border-[#40352B]/25 bg-transparent text-[#151412] hover:border-[#C69A43] hover:bg-[#F1EDE4]"
              : "nd-btn-secondary"
          )}
        >
          <span>Explore Room</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
        <Link
          href={`${room.route}#booking-panel`}
          className="nd-btn nd-btn-primary min-h-[44px] w-full justify-center px-5 py-2.5 text-[11px] tracking-[0.16em]"
        >
          <span>Enquire Now</span>
        </Link>
      </div>
    </article>
  );
}
