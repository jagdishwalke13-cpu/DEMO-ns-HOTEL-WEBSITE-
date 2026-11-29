import Link from "next/link";
import { ArrowRight, MapPin, ShieldAlert, Sparkles, Users, UtensilsCrossed } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getDirectoryImages } from "@/lib/media";
import { Button } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { Container } from "@/components/common/Container";
import { ImageWrapper } from "@/components/common/ImageWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { BookingInquiryPanel } from "@/components/rooms/BookingInquiryPanel";

/** SECTION 03 – WELCOME TO ND SUITES */
export function WelcomeSection() {
  const exteriorImages = getDirectoryImages("/images/hotel/exterior");
  const welcomePhoto = exteriorImages[0] ?? HOTEL_CONFIG.media.heroDesktopPoster;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <SectionHeading
              headingId="about-heading"
              eyebrow="WELCOME TO ND SUITES"
              title="Thoughtful boutique hospitality in Nagpur."
              description="Located on South Ambazari Road in Shraddhanand Peth, ND Suites by Sagar brings together 30 guest rooms across four distinct categories, an on-property fine dining restaurant, and a dedicated 50-person conference hall."
            />

            <p className="nd-body">
              Designed with calm architectural poise and warm contemporary
              detail, the property offers an inviting setting whether you are
              visiting Nagpur for executive travel, dining with family, or
              hosting a focused gathering.
            </p>

            <div className="pt-2">
              <Button href="/rooms" variant="secondary" size="md">
                <span>Explore Accommodation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageWrapper
              src={welcomePhoto}
              alt={`${HOTEL_CONFIG.brand.fullName} exterior in ${HOTEL_CONFIG.brand.city}`}
              aspectRatio="16/9"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** SECTION 04 – PROPERTY HIGHLIGHTS */
export function PropertyHighlightsSection() {
  return (
    <section
      aria-label="Property Highlights"
      className="border-t border-[#F5F1E8]/10 bg-[#101010] py-14 md:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOTEL_CONFIG.highlights.map((item) => (
            <div
              key={item.id}
              className="border-l border-[#C69A43]/45 bg-[#0C0C0C] px-6 py-5"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C69A43]">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-2xl text-[#FFFFFF] sm:text-[26px]">
                {item.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F1E8]/65">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** SECTION 06 – FINE DINING INTRODUCTION */
export function FineDiningSection() {
  const restaurantImages = getDirectoryImages(
    HOTEL_CONFIG.facilities.restaurant.assetDirectory
  );

  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ImageWrapper
              src={restaurantImages[0] ?? null}
              alt={`${HOTEL_CONFIG.facilities.restaurant.name} at ${HOTEL_CONFIG.brand.fullName}`}
              aspectRatio="4/3"
              placeholderLabel="Fine Dining Restaurant Photography Pending"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C69A43]">
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              <span>On-Property Culinary Venue</span>
            </div>

            <SectionHeading
              headingId="dining-heading"
              eyebrow="CULINARY EXPERIENCE"
              title={HOTEL_CONFIG.facilities.restaurant.name}
              description={HOTEL_CONFIG.facilities.restaurant.summary}
            />

            <p className="text-xs uppercase tracking-[0.16em] text-[#F5F1E8]/60">
              Menu highlights and dining hours are shared directly on enquiry.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="/dining" variant="secondary" size="md">
                <span>Explore Dining</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** SECTION 07 – MEETINGS AND EVENTS */
export function MeetingsEventsSection() {
  const conferenceImages = getDirectoryImages(
    HOTEL_CONFIG.facilities.conferenceHall.assetDirectory
  );

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">
            <div className="inline-flex items-center gap-2 border border-[#C69A43]/35 bg-[#121212] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E3C477]">
              <Users className="h-3.5 w-3.5 text-[#C69A43]" aria-hidden="true" />
              <span>
                {HOTEL_CONFIG.facilities.conferenceHall.capacityPersons}-Person
                Capacity
              </span>
            </div>

            <SectionHeading
              headingId="events-heading"
              eyebrow="MEETINGS & EVENTS"
              title={HOTEL_CONFIG.facilities.conferenceHall.name}
              description={HOTEL_CONFIG.facilities.conferenceHall.summary}
            />

            <p className="text-xs uppercase tracking-[0.16em] text-[#F5F1E8]/60">
              Seating arrangements and event details are coordinated directly
              by our team.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="/meetings-events" variant="primary" size="md">
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <ImageWrapper
              src={conferenceImages[0] ?? null}
              alt={`${HOTEL_CONFIG.facilities.conferenceHall.name} at ${HOTEL_CONFIG.brand.fullName}`}
              aspectRatio="4/3"
              placeholderLabel="Conference Hall (50 Persons) Photography Pending"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** SECTION 08 – HOTEL GALLERY PREVIEW */
export function GalleryPreviewSection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="VISUAL ARCHIVE"
            title="Hotel Gallery Preview"
            description="Property spaces organized across Exterior, Lobby, Rooms, Restaurant, and Conference Hall. Real photography appears automatically as assets are supplied."
          />
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C69A43]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>5 Curated Spaces</span>
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HOTEL_CONFIG.galleryCategories.map((item) => {
            const files = getDirectoryImages(item.assetDirectory);
            const src = files[0] ?? item.fallbackImage;
            return (
              <div key={item.id} className="space-y-3">
                <ImageWrapper
                  src={src}
                  alt={item.alt}
                  aspectRatio="4/3"
                  placeholderLabel={`${item.label} Photography Pending`}
                />
                <div className="flex items-center justify-between px-1">
                  <p className="font-serif text-lg text-[#FFFFFF]">
                    {item.label}
                  </p>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#C69A43]/80">
                    {src ? "Available" : "Pending"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/** SECTION 09 – LOCATION */
export function LocationSection() {
  const { address } = HOTEL_CONFIG;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
    >
      <Container>
        <div className="nd-card grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="nd-eyebrow">LOCATION &amp; ACCESS</p>
            <h2 id="contact-heading" className="nd-heading-section">
              Find us in Nagpur.
            </h2>
            <div className="nd-divider-gold" aria-hidden="true" />
            <div className="flex items-start gap-3 pt-2 text-sm leading-relaxed text-[#F5F1E8]/90">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#C69A43]"
                aria-hidden="true"
              />
              <address className="not-italic">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.cityPostal}, {address.regionCountry}
              </address>
            </div>

            {!address.mapsVerified ? (
              <p className="flex items-start gap-2 text-xs text-[#F5F1E8]/60">
                <ShieldAlert
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69A43]"
                  aria-hidden="true"
                />
                <span>
                  Address remains configurable and external Google Maps
                  directions will be enabled once exact property coordinates
                  are verified by the owner.
                </span>
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <CallButton hideWhenUnconfigured className="w-full justify-center" />
            <WhatsAppButton
              hideWhenUnconfigured
              className="w-full justify-center"
            />
            <Button href="/contact" variant="secondary" className="w-full">
              Visit Contact Page
            </Button>
            {address.mapsVerified && address.googleMapsUrl ? (
              <Button
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="w-full justify-center"
              >
                Open Directions
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** SECTION 10 – FINAL BOOKING CTA */
export function FinalBookingCtaSection() {
  return (
    <section
      id="book-stay"
      aria-labelledby="final-cta-heading"
      className="nd-section border-t border-[#C69A43]/25 bg-gradient-to-b from-[#121212] to-[#080808]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <p className="nd-eyebrow">RESERVATIONS</p>
            <h2 id="final-cta-heading" className="nd-heading-section">
              Make Your Stay Memorable
            </h2>
            <div className="nd-divider-gold" aria-hidden="true" />
            <p className="nd-body">
              Select your room category and preferred dates to prepare a direct
              booking enquiry, or explore each room category page individually.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="#booking-panel" variant="primary" size="lg">
                <span>ENQUIRE NOW</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Link
                href="/rooms"
                className="nd-btn nd-btn-secondary min-h-[48px] px-6 text-xs"
              >
                View All 4 Categories
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingInquiryPanel
              allowCategorySelection
              heading="Direct Stay Enquiry"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
