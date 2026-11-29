import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getRoomMedia } from "@/lib/media";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RoomCategoryCard } from "@/components/rooms/RoomCategoryCard";

/** SECTION 05 – FEATURED ROOMS */
export function FeaturedRooms() {
  const { categories, totalRooms } = HOTEL_CONFIG.inventory;

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            headingId="rooms-heading"
            eyebrow="FEATURED ROOMS"
            title="Four distinct room categories."
            description={`Explore our confirmed ${totalRooms}-room inventory. Each category has its own dedicated page with tailored room details and booking enquiry.`}
          />
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
              Total Inventory: {totalRooms} Rooms
            </p>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:text-[#E3C477]"
            >
              <span>Rooms &amp; Suites Overview</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((room, index) => {
            const { coverImage, coverIsPreview } = getRoomMedia(room);
            return (
              <RoomCategoryCard
                key={room.slug}
                room={room}
                index={index}
                showImage
                previewImage={coverImage}
                isConceptualPreview={coverIsPreview}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
