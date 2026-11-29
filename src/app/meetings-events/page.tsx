import type { Metadata } from "next";
import { Check, Users } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getDirectoryImages } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { BookingCTA } from "@/components/common/BookingCTA";
import { Container } from "@/components/common/Container";
import { ImageGallery } from "@/components/common/ImageGallery";
import { InnerPageHero } from "@/components/common/InnerPageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EventInquiryForm } from "@/components/forms/EventInquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Meetings & Events",
  description: `Host meetings and gatherings at ${HOTEL_CONFIG.brand.fullName} in Nagpur, featuring a dedicated Conference Hall with ${HOTEL_CONFIG.facilities.conferenceHall.capacityPersons}-person capacity.`,
  path: "/meetings-events",
});

export default function MeetingsEventsPage() {
  const { conferenceHall } = HOTEL_CONFIG.facilities;
  const conferenceImages = getDirectoryImages(conferenceHall.assetDirectory);
  const confirmedArrangements = conferenceHall.arrangements.filter(
    (item) => item.confirmed
  );
  const confirmedFacilities = conferenceHall.facilitiesList.filter(
    (item) => item.confirmed
  );

  return (
    <div className="bg-[#080808]">
      {/* SECTION 01 – CONFERENCE HERO */}
      <InnerPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Meetings & Events" },
        ]}
        eyebrow="BUSINESS & GATHERINGS"
        title="Meet. Connect. Achieve."
        description="Discover a professional space for meetings and gatherings at ND Suites."
        badgeText={`${conferenceHall.capacityPersons}-Person Capacity Conference Hall`}
        ctaLabel="Enquire About the Hall"
        ctaHref="#event-inquiry"
        secondaryCtaLabel="Explore Gallery"
        secondaryCtaHref="#conference-gallery"
        imageSrc={conferenceImages[0] ?? null}
        imageAlt={`${conferenceHall.name} at ${HOTEL_CONFIG.brand.fullName}`}
        imagePlaceholderLabel="Conference Hall Photography Pending Client Delivery"
      />

      {/* SECTION 02 – INTRODUCTION & SECTION 03 – CAPACITY */}
      <section
        aria-labelledby="conference-intro-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeading
                headingId="conference-intro-heading"
                eyebrow="CONFERENCE VENUE"
                title={conferenceHall.name}
                description={conferenceHall.summary}
              />
            </div>

            <div className="nd-card space-y-4 border-[#C69A43]/30 p-7 sm:p-9 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Confirmed Venue Capacity</span>
              </div>
              <p className="font-serif text-4xl text-[#FFFFFF]">
                {conferenceHall.capacityPersons}-Person Capacity
              </p>
              <p className="text-xs leading-relaxed text-[#F5F1E8]/70">
                Capacity indicates the supplied overall capacity of the
                conference hall. Exact seating capacity per individual layout
                (boardroom, classroom, U-shape, or theatre) should be confirmed
                with the hotel team before booking.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 04 – CONFERENCE GALLERY */}
      <section
        id="conference-gallery"
        aria-labelledby="conference-gallery-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <SectionHeading
            headingId="conference-gallery-heading"
            eyebrow="CONFERENCE GALLERY"
            title="Venue Photographs"
            description={
              conferenceImages.length > 0
                ? "Select any photograph to view full screen."
                : "Visual showcase of our 50-person conference venue."
            }
          />
          <div className="mt-10">
            <ImageGallery
              images={conferenceImages.map((src, idx) => ({
                src,
                alt: `${conferenceHall.name} photograph ${idx + 1}`,
                caption: conferenceHall.name,
              }))}
              title={conferenceHall.name}
              emptyPlaceholderLabels={[
                "Conference Hall Main View Pending",
                "Meeting Table View Pending",
                "Presentation Space Pending",
              ]}
            />
          </div>
        </Container>
      </section>

      {/* SECTION 05 – MEETING ARRANGEMENTS & SECTION 06 – AVAILABLE FACILITIES */}
      <section
        aria-label="Configurable Arrangements and Facilities"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Section 05 – Meeting Arrangements */}
            <div className="nd-card p-7 sm:p-9">
              <p className="nd-eyebrow">SEATING CONFIGURATIONS</p>
              <h2 className="nd-heading-card mt-3">Meeting Arrangements</h2>
              <div className="nd-divider-gold mt-4" aria-hidden="true" />

              {confirmedArrangements.length > 0 ? (
                <ul className="mt-6 space-y-3">
                  {confirmedArrangements.map((arr) => (
                    <li
                      key={arr.id}
                      className="flex items-center justify-between border-b border-[#F5F1E8]/10 pb-3 text-sm text-[#F5F1E8]"
                    >
                      <span>{arr.name}</span>
                      {arr.capacityNote ? (
                        <span className="text-xs text-[#E3C477]">
                          {arr.capacityNote}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-sm leading-relaxed text-[#F5F1E8]/70">
                  Configurable seating arrangements (Boardroom, Theatre,
                  Classroom, U-Shaped, and custom setups) are prepared in
                  configuration and will be publicly listed once confirmed by
                  the hotel team.
                </p>
              )}
            </div>

            {/* Section 06 – Available Facilities */}
            <div className="nd-card p-7 sm:p-9">
              <p className="nd-eyebrow">TECHNICAL &amp; EVENT SUPPORT</p>
              <h2 className="nd-heading-card mt-3">Available Facilities</h2>
              <div className="nd-divider-gold mt-4" aria-hidden="true" />

              {confirmedFacilities.length > 0 ? (
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {confirmedFacilities.map((facility) => (
                    <li
                      key={facility.id}
                      className="flex items-center gap-2.5 text-sm text-[#F5F1E8]/85"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#C69A43]"
                        aria-hidden="true"
                      />
                      <span>{facility.name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-sm leading-relaxed text-[#F5F1E8]/70">
                  Equipment and support facilities (projector, display screen,
                  microphones, audio system, Wi-Fi, and catering options) are
                  hidden from public listing until verified by the hotel owner.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 07 – EVENT INQUIRY FORM */}
      <section
        aria-label="Conference Hall Event Enquiry Form"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <EventInquiryForm />
          </div>
        </Container>
      </section>

      {/* SECTION 08 – FINAL CTA */}
      <BookingCTA
        eyebrow="CONFERENCE & EVENT DESK"
        heading="Enquire About the Conference Hall"
        description={`Reach out to plan your upcoming meeting or gathering for up to ${conferenceHall.capacityPersons} persons at ${HOTEL_CONFIG.brand.fullName}.`}
        primaryHref="#event-inquiry"
        primaryLabel="Open Event Enquiry Form"
      />
    </div>
  );
}
