import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getRoomMedia } from "@/lib/media";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageWrapper } from "@/components/common/ImageWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BookingInquiryPanel } from "@/components/rooms/BookingInquiryPanel";
import { RoomCategoryCard } from "@/components/rooms/RoomCategoryCard";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description: `Explore the ${HOTEL_CONFIG.inventory.totalRooms} rooms across four distinct categories at ${HOTEL_CONFIG.brand.fullName} in Nagpur: Suite Rooms, Business Twin Rooms, Oak Rooms, and Maple Rooms.`,
  alternates: {
    canonical: "/rooms",
  },
  openGraph: {
    title: `Rooms & Suites | ${HOTEL_CONFIG.brand.fullName}`,
    description: `Suite Rooms (4), Business Twin Rooms (3), Oak Rooms (10), and Maple Rooms (13) at ${HOTEL_CONFIG.brand.fullName}, Nagpur.`,
    url: "/rooms",
    siteName: HOTEL_CONFIG.brand.fullName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: HOTEL_CONFIG.media.heroDesktopPoster,
        alt: `${HOTEL_CONFIG.brand.fullName} Rooms & Suites`,
      },
    ],
  },
};

export default function RoomsOverviewPage() {
  const { categories, totalRooms } = HOTEL_CONFIG.inventory;

  return (
    <div className="bg-[#080808] pt-24 pb-16 sm:pt-28">
      {/* 1. Page Hero & 2. Breadcrumbs */}
      <section aria-labelledby="rooms-overview-title" className="pb-14 md:pb-20">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#F5F1E8]/60"
          >
            <Link href="/" className="transition-colors hover:text-[#E3C477]">
              Home
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-[#C69A43]/60"
              aria-hidden="true"
            />
            <span className="text-[#E3C477]">Rooms &amp; Suites</span>
          </nav>

          {/* 3. Rooms & Suites Introduction */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="nd-eyebrow">ACCOMMODATION OVERVIEW</p>
              <h1 id="rooms-overview-title" className="nd-heading-hero">
                Rooms &amp; Suites
              </h1>
              <div className="nd-divider-gold" aria-hidden="true" />
              <p className="nd-lead max-w-2xl">
                {HOTEL_CONFIG.brand.fullName} features{" "}
                <strong className="font-medium text-[#FFFFFF]">
                  {totalRooms} guest rooms
                </strong>{" "}
                across{" "}
                <strong className="font-medium text-[#FFFFFF]">
                  {categories.length} distinct room categories
                </strong>
                . Select any category below to open its dedicated detail page,
                gallery, and category-specific booking enquiry.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="#rooms-booking" variant="primary" size="md">
                  Enquire About a Stay
                </Button>
                <Button href="#rooms-comparison" variant="secondary" size="md">
                  Compare Categories
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImageWrapper
                src={HOTEL_CONFIG.media.heroDesktopPoster}
                alt={`${HOTEL_CONFIG.brand.fullName} accommodation showcase`}
                aspectRatio="4/3"
                priority
              />
            </div>
          </div>

          {/* 4 & 5. Four Category-Specific Room Cards & Room Counts */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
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

      {/* 6. Verified Room Comparison */}
      <section
        id="rooms-comparison"
        aria-labelledby="comparison-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <SectionHeading
            headingId="comparison-heading"
            eyebrow="VERIFIED INVENTORY COMPARISON"
            title="Category breakdown at a glance."
            description="Only owner-confirmed facts are published below. Room sizes, occupancy limits, and nightly rates will populate automatically once confirmed."
          />

          <div className="mt-10 overflow-x-auto border border-[#F5F1E8]/12 bg-[#080808]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#C69A43]/25 bg-[#121212] text-[11px] uppercase tracking-[0.18em] text-[#C69A43]">
                <tr>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Rooms on Property</th>
                  <th className="px-6 py-4 font-semibold">Bed Configuration</th>
                  <th className="px-6 py-4 font-semibold">Tariff &amp; Specs</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Category Page
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F1E8]/10">
                {categories.map((room) => (
                  <tr key={room.slug} className="hover:bg-[#121212]/70">
                    <td className="px-6 py-4 font-serif text-lg text-[#FFFFFF]">
                      {room.name}
                    </td>
                    <td className="px-6 py-4 text-[#E3C477]">
                      {room.quantity} {room.quantity === 1 ? "Room" : "Rooms"}
                    </td>
                    <td className="px-6 py-4 text-[#F5F1E8]/80">
                      {room.bedConfiguration ?? "Pending owner confirmation"}
                    </td>
                    <td className="px-6 py-4 text-xs uppercase tracking-[0.12em] text-[#F5F1E8]/55">
                      {room.price !== null
                        ? `From ₹${room.price.toLocaleString("en-IN")}`
                        : "Pending owner confirmation"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={room.route}
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#C69A43] hover:text-[#E3C477]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 7. Booking Inquiry CTA & 8. Other Relevant Hotel Content */}
      <section
        id="rooms-booking"
        aria-labelledby="rooms-inquiry-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading
                headingId="rooms-inquiry-heading"
                eyebrow="BOOKING ENQUIRY & FACILITIES"
                title="Enquire about your stay."
                description="Choose any of our four room categories to prepare an enquiry, or explore our on-property fine dining and conference venue."
              />

              <div className="space-y-4 border-t border-[#F5F1E8]/10 pt-6">
                <div className="nd-card p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C69A43]">
                    On-Property Dining
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#FFFFFF]">
                    {HOTEL_CONFIG.facilities.restaurant.name}
                  </p>
                  <Link
                    href={HOTEL_CONFIG.facilities.restaurant.anchorHref}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#E3C477]"
                  >
                    <span>View Dining Overview</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="nd-card p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C69A43]">
                    Meetings &amp; Gatherings
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#FFFFFF]">
                    {HOTEL_CONFIG.facilities.conferenceHall.name} &mdash;{" "}
                    {HOTEL_CONFIG.facilities.conferenceHall.capacityPersons}{" "}
                    Persons
                  </p>
                  <Link
                    href={HOTEL_CONFIG.facilities.conferenceHall.anchorHref}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#E3C477]"
                  >
                    <span>View Conference Overview</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingInquiryPanel
                allowCategorySelection
                heading="Select Room Category & Enquire"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
