import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Check,
  Eye,
  Layers,
  MapPin,
  Maximize2,
  Users,
} from "lucide-react";
import { HOTEL_CONFIG, type RoomCategoryData } from "@/config/hotel";
import { getRoomMedia } from "@/lib/media";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { Container } from "@/components/common/Container";
import { ImageWrapper } from "@/components/common/ImageWrapper";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { InRoomGuestServices } from "./InRoomGuestServices";
import { RoomBookingPanel } from "./RoomBookingPanel";
import { RoomCategoryCard } from "./RoomCategoryCard";
import { RoomFaqAccordion, type RoomFaqItem } from "./RoomFaqAccordion";
import { RoomGalleryShowcase } from "./RoomGalleryShowcase";

interface RoomCategoryDetailTemplateProps {
  room: RoomCategoryData;
}

export function RoomCategoryDetailTemplate({
  room,
}: RoomCategoryDetailTemplateProps) {
  const { coverImage, gallery } = getRoomMedia(room);
  const editorialImage = gallery[1]?.src ?? coverImage;
  const otherCategories = HOTEL_CONFIG.inventory.categories.filter(
    (item) => item.slug !== room.slug
  );
  const { bookingPolicies } = HOTEL_CONFIG;

  // SECTION 02 – Room at a Glance (verified data only; never empty blank boxes)
  const glanceItems = [
    {
      id: "qty",
      icon: Layers,
      label: "Room Quantity",
      value: `${room.quantity} ${room.quantity === 1 ? "Room" : "Rooms"}`,
    },
    ...(room.bedConfiguration
      ? [
          {
            id: "bed",
            icon: BedDouble,
            label: "Bed Type",
            value: room.bedConfiguration,
          },
        ]
      : []),
    ...(room.specifications.maxOccupancy ?? room.occupancy
      ? [
          {
            id: "occupancy",
            icon: Users,
            label: "Guest Capacity",
            value: (room.specifications.maxOccupancy ?? room.occupancy)!,
          },
        ]
      : []),
    ...(room.specifications.roomArea ?? room.roomSize
      ? [
          {
            id: "size",
            icon: Maximize2,
            label: "Room Size",
            value: (room.specifications.roomArea ?? room.roomSize)!,
          },
        ]
      : []),
    ...(room.specifications.viewInformation
      ? [
          {
            id: "view",
            icon: Eye,
            label: "Room View",
            value: room.specifications.viewInformation,
          },
        ]
      : []),
  ];

  // SECTION 05 – Compact Specification Rows (verified fields only)
  const specificationRows = [
    { label: "Category", value: room.name },
    {
      label: "Quantity",
      value: `${room.quantity} ${room.quantity === 1 ? "Room" : "Rooms"}`,
    },
    ...(room.specifications.bedType ?? room.bedConfiguration
      ? [
          {
            label: "Bed Configuration",
            value: (room.specifications.bedType ?? room.bedConfiguration)!,
          },
        ]
      : []),
    ...(room.specifications.roomArea ?? room.roomSize
      ? [
          {
            label: "Room Area",
            value: (room.specifications.roomArea ?? room.roomSize)!,
          },
        ]
      : []),
    ...(room.specifications.maxOccupancy ?? room.occupancy
      ? [
          {
            label: "Maximum Occupancy",
            value: (room.specifications.maxOccupancy ?? room.occupancy)!,
          },
        ]
      : []),
    ...(room.specifications.viewInformation
      ? [{ label: "View", value: room.specifications.viewInformation }]
      : []),
    ...(room.specifications.floorInformation
      ? [{ label: "Floor", value: room.specifications.floorInformation }]
      : []),
    ...(room.specifications.smokingPolicy
      ? [{ label: "Smoking Policy", value: room.specifications.smokingPolicy }]
      : []),
    ...(room.price !== null
      ? [
          {
            label: "Nightly Tariff",
            value: `₹${room.price.toLocaleString("en-IN")} / night`,
          },
        ]
      : []),
  ];

  // SECTION 06 – Room Facilities (hidden completely when no amenities are confirmed)
  const facilityGroups = [
    { title: "Bed and Bedroom", items: room.amenityGroups.bedroomComfort },
    { title: "Bathroom", items: room.amenityGroups.bathroomFacilities },
    { title: "Technology", items: room.amenityGroups.technology },
    { title: "In-Room Comfort", items: room.amenityGroups.inRoomFacilities },
    {
      title: "Other Confirmed Facilities",
      items: room.amenityGroups.additionalServices,
    },
  ].filter((group) => group.items.length > 0);
  const hasAmenities = facilityGroups.length > 0 || room.amenities.length > 0;

  // SECTION 08 – Booking Information (hidden completely until confirmed)
  const policyRows = [
    ...(bookingPolicies.checkInTime
      ? [{ label: "Check-in Time", value: bookingPolicies.checkInTime }]
      : []),
    ...(bookingPolicies.checkOutTime
      ? [{ label: "Check-out Time", value: bookingPolicies.checkOutTime }]
      : []),
    ...(bookingPolicies.childrenPolicy
      ? [{ label: "Children Policy", value: bookingPolicies.childrenPolicy }]
      : []),
    ...(bookingPolicies.extraBedPolicy
      ? [{ label: "Extra Bed Policy", value: bookingPolicies.extraBedPolicy }]
      : []),
    ...(bookingPolicies.cancellationPolicy
      ? [
          {
            label: "Cancellation Policy",
            value: bookingPolicies.cancellationPolicy,
          },
        ]
      : []),
    ...(bookingPolicies.paymentInformation
      ? [
          {
            label: "Payment Information",
            value: bookingPolicies.paymentInformation,
          },
        ]
      : []),
  ];

  // SECTION 09 – Category-Specific Verified FAQ
  const faqItems: RoomFaqItem[] = [
    {
      id: `${room.slug}-qty`,
      question: `How many ${room.name} are available at ND Suites?`,
      answer: `ND Suites by Sagar has ${room.quantity} ${
        room.quantity === 1 ? "room" : "rooms"
      } in the ${room.name} category out of 30 total rooms on property.`,
    },
    ...(room.bedConfiguration
      ? [
          {
            id: `${room.slug}-bed`,
            question: `What bed configuration is provided in ${room.name}?`,
            answer: `${room.name} are configured with ${room.bedConfiguration}.`,
          },
        ]
      : []),
    ...(room.specifications.maxOccupancy ?? room.occupancy
      ? [
          {
            id: `${room.slug}-occ`,
            question: `What is the maximum occupancy for ${room.name}?`,
            answer: `Maximum occupancy is ${
              room.specifications.maxOccupancy ?? room.occupancy
            }.`,
          },
        ]
      : []),
    ...(bookingPolicies.checkInTime
      ? [
          {
            id: `${room.slug}-checkin`,
            question: "What are the check-in and check-out times?",
            answer: `Check-in is ${bookingPolicies.checkInTime}${
              bookingPolicies.checkOutTime
                ? ` and check-out is ${bookingPolicies.checkOutTime}`
                : ""
            }.`,
          },
        ]
      : []),
    {
      id: `${room.slug}-enquire`,
      question: `How do I check availability and tariff for ${room.name}?`,
      answer: `Submit your preferred dates in the reservation enquiry panel below. Our hotel team reviews availability and replies directly with applicable tariff details.`,
    },
  ];

  const roomJsonLd = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name,
    description: room.overview.detailedDescription ?? room.shortDescription,
    url: `${HOTEL_CONFIG.domain.url}${room.route}`,
    ...(room.bedConfiguration
      ? {
          bed: {
            "@type": "BedDetails",
            typeOfBed: room.bedConfiguration,
          },
        }
      : {}),
  };

  return (
    <div className="bg-[#080808]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomJsonLd) }}
      />

      {/* 1. DRAMATIC DARK ASYMMETRIC HERO (55-60% Photography Weight on Desktop) */}
      <section
        aria-labelledby="room-category-title"
        className="bg-gradient-to-b from-[#080808] to-[#151412] pt-24 pb-12 sm:pt-28 md:pb-16"
      >
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Rooms & Suites", href: "/rooms" },
              { label: room.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Stack (~42%) */}
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="nd-eyebrow">ACCOMMODATION</span>
                <span className="border border-[#C69A43]/35 bg-[#151412] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E3C477]">
                  {room.quantity} {room.quantity === 1 ? "Room" : "Rooms"}
                </span>
              </div>

              <h1 id="room-category-title" className="nd-heading-hero">
                {room.name}
              </h1>

              <div className="nd-divider-gold" aria-hidden="true" />

              <p className="nd-lead text-[#F1EDE4]/85">
                {room.shortDescription}
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href="#booking-panel" variant="primary" size="lg">
                  <span>Book This Room</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="#room-gallery" variant="secondary" size="lg">
                  <span>Explore Gallery</span>
                </Button>
              </div>
            </div>

            {/* Right Dominant Room Photograph (~58%) */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <ImageWrapper
                src={coverImage}
                alt={`${room.name} at ${HOTEL_CONFIG.brand.fullName}`}
                aspectRatio="4/3"
                priority
                placeholderLabel={room.name}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="border-[#C69A43]/25 shadow-2xl"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. ROOM AT A GLANCE STRIP (#151412 Charcoal) */}
      <section
        aria-label="Room at a Glance"
        className="border-y border-[#F1EDE4]/10 bg-[#151412] py-6 md:py-8"
      >
        <Container>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            {glanceItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#C69A43]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F1EDE4]/60">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg text-[#FFFFFF] sm:text-xl">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. WARM IVORY EDITORIAL ROOM DESCRIPTION (#F1EDE4) */}
      <section
        aria-labelledby="room-overview-heading"
        className="nd-section bg-[#F1EDE4] text-[#151412]"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <ImageWrapper
                src={editorialImage}
                alt={`${room.name} interior view at ${HOTEL_CONFIG.brand.fullName}`}
                aspectRatio="4/3"
                placeholderLabel={room.name}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="border-[#DDD5C7] bg-[#DDD5C7]"
              />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
                ROOM OVERVIEW
              </p>
              <h2
                id="room-overview-heading"
                className="font-serif text-3xl font-medium leading-tight text-[#151412] sm:text-5xl"
              >
                {room.name} at ND Suites
              </h2>
              <div className="h-px w-12 bg-[#C69A43]" aria-hidden="true" />

              <p className="text-base leading-relaxed text-[#40352B] sm:text-lg">
                {room.overview.categoryIntroduction}
              </p>

              {room.overview.detailedDescription ? (
                <p className="text-sm leading-relaxed text-[#40352B]">
                  {room.overview.detailedDescription}
                </p>
              ) : null}

              {room.overview.interiorDesignInfo ||
              room.overview.roomLayoutInfo ||
              room.overview.comfortDetails ? (
                <div className="space-y-4 border-t border-[#DDD5C7] pt-5 text-sm leading-relaxed text-[#40352B]">
                  {room.overview.interiorDesignInfo ? (
                    <p>
                      <strong className="font-semibold text-[#151412]">
                        Interior Design:{" "}
                      </strong>
                      {room.overview.interiorDesignInfo}
                    </p>
                  ) : null}
                  {room.overview.roomLayoutInfo ? (
                    <p>
                      <strong className="font-semibold text-[#151412]">
                        Room Layout:{" "}
                      </strong>
                      {room.overview.roomLayoutInfo}
                    </p>
                  ) : null}
                  {room.overview.comfortDetails ? (
                    <p>
                      <strong className="font-semibold text-[#151412]">
                        Accommodation Details:{" "}
                      </strong>
                      {room.overview.comfortDetails}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          {/* 4. COMPACT SPECIFICATION TABLE (Directly integrated in Warm Ivory editorial flow) */}
          <div className="mt-14 border-t border-[#DDD5C7] pt-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
                  ROOM SUMMARY
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#151412] sm:text-3xl">
                  Accommodation Details
                </h3>
              </div>

              <dl className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {specificationRows.map((row) => (
                  <div
                    key={row.label}
                    className="border-b border-[#DDD5C7] pb-3.5"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7426]">
                      {row.label}
                    </dt>
                    <dd className="mt-1 font-serif text-xl font-medium text-[#151412]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. PHOTO-LED ROOM GALLERY (#080808 Deep Obsidian) */}
      <section
        id="room-gallery"
        aria-labelledby="category-gallery-heading"
        className="nd-section bg-[#080808]"
      >
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="nd-eyebrow">PHOTOGRAPHY</p>
              <h2 id="category-gallery-heading" className="nd-heading-section">
                Inside {room.name}
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#F1EDE4]/65">
              Select any photograph to open the fullscreen gallery viewer.
            </p>
          </div>

          <div className="mt-10">
            <RoomGalleryShowcase photos={gallery} roomName={room.name} />
          </div>
        </Container>
      </section>

      {/* 6. ROOM FACILITIES (Hidden completely until owner confirms amenities) */}
      {hasAmenities ? (
        <section
          aria-labelledby="room-amenities-heading"
          className="nd-section bg-[#F1EDE4] text-[#151412]"
        >
          <Container>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
              IN-ROOM AMENITIES
            </p>
            <h2
              id="room-amenities-heading"
              className="mt-2 font-serif text-3xl font-medium text-[#151412] sm:text-4xl"
            >
              Room Facilities
            </h2>

            {facilityGroups.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {facilityGroups.map((group) => (
                  <div
                    key={group.title}
                    className="border-t border-[#DDD5C7] pt-5"
                  >
                    <h3 className="font-serif text-xl font-medium text-[#151412]">
                      {group.title}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {group.items.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2.5 text-sm text-[#40352B]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[#C69A43]"
                            aria-hidden="true"
                          />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {room.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-2.5 text-sm text-[#40352B]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#C69A43]"
                      aria-hidden="true"
                    />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </section>
      ) : null}

      {/* 7. COMPACT GUEST ASSISTANCE & SERVICES (#151412) */}
      <InRoomGuestServices />

      {/* 8. BOOKING INFORMATION (Hidden completely until owner confirms policies) */}
      {policyRows.length > 0 ? (
        <section
          aria-labelledby="booking-info-heading"
          className="border-b border-[#DDD5C7] bg-[#F1EDE4] py-14 text-[#151412]"
        >
          <Container>
            <h2
              id="booking-info-heading"
              className="font-serif text-2xl font-medium text-[#151412] sm:text-3xl"
            >
              Stay &amp; Booking Policies
            </h2>
            <dl className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {policyRows.map((policy) => (
                <div
                  key={policy.label}
                  className="border-t border-[#DDD5C7] pt-4"
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7426]">
                    {policy.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#40352B]">
                    {policy.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      {/* 9. WARM IVORY FAQ ACCORDION (#F1EDE4) */}
      <section
        aria-labelledby="room-faq-heading"
        className="nd-section bg-[#F1EDE4] text-[#151412]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
                GUEST QUESTIONS
              </p>
              <h2
                id="room-faq-heading"
                className="font-serif text-3xl font-medium text-[#151412] sm:text-4xl"
              >
                {room.name} FAQ
              </h2>
              <p className="text-sm leading-relaxed text-[#40352B]">
                Answers based on confirmed room details and booking enquiry
                guidance.
              </p>
            </div>
            <div className="lg:col-span-8">
              <RoomFaqAccordion
                items={faqItems}
                roomName={room.name}
                variant="ivory"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 10. REBUILT TWO-COLUMN BOOKING PANEL (#151412) */}
      <section
        aria-label={`${room.name} Booking Enquiry`}
        className="nd-section bg-[#151412]"
      >
        <Container>
          <RoomBookingPanel room={room} />
        </Container>
      </section>

      {/* 11. OTHER ACCOMMODATION OPTIONS (#F1EDE4 Warm Ivory) */}
      <section
        aria-labelledby="other-rooms-heading"
        className="nd-section bg-[#F1EDE4] text-[#151412]"
      >
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
                EXPLORE FURTHER
              </p>
              <h2
                id="other-rooms-heading"
                className="mt-2 font-serif text-3xl font-medium text-[#151412] sm:text-4xl"
              >
                Other Room Categories
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#40352B] transition-colors hover:text-[#9A7426]"
            >
              <span>View All Categories</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherCategories.map((other, idx) => {
              const otherMedia = getRoomMedia(other);
              return (
                <RoomCategoryCard
                  key={other.slug}
                  room={other}
                  index={idx}
                  showImage
                  compact
                  variant="ivory"
                  previewImage={otherMedia.coverImage}
                />
              );
            })}
          </div>
        </Container>
      </section>

      {/* 12. FINAL RESERVATION CTA (#080808 Deep Black) */}
      <section
        aria-labelledby="category-final-cta-heading"
        className="border-t border-[#C69A43]/25 bg-[#080808] py-16 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="nd-eyebrow">RESERVATION ASSISTANCE</p>
              <h2
                id="category-final-cta-heading"
                className="nd-heading-section"
              >
                Enquire About This Room
              </h2>
              <div className="nd-divider-gold" aria-hidden="true" />
              <p className="nd-body max-w-xl">
                Planning a stay in our{" "}
                <strong className="font-medium text-[#FFFFFF]">
                  {room.name}
                </strong>{" "}
                ({room.quantity} {room.quantity === 1 ? "room" : "rooms"} on
                property)? Share your dates above for direct confirmation from
                ND Suites by Sagar.
              </p>
              <div className="flex items-start gap-2.5 text-xs text-[#F1EDE4]/70">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69A43]"
                  aria-hidden="true"
                />
                <span>
                  {HOTEL_CONFIG.address.line1}, {HOTEL_CONFIG.address.line2},{" "}
                  {HOTEL_CONFIG.address.cityPostal}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <Button
                href="#booking-panel"
                variant="primary"
                size="lg"
                className="w-full"
              >
                <span>Enquire for {room.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <WhatsAppButton
                hideWhenUnconfigured
                label={`WhatsApp: ${room.name}`}
                roomCategory={room.name}
                variant="secondary"
                size="lg"
                className="w-full"
              />
              <CallButton
                hideWhenUnconfigured
                size="lg"
                className="w-full"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
