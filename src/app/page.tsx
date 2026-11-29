import { HOTEL_CONFIG } from "@/config/hotel";
import { getHeroMediaAvailability } from "@/lib/media";
import { FeaturedRooms } from "@/components/home/FeaturedRooms";
import { HeroSection } from "@/components/home/HeroSection";
import {
  FinalBookingCtaSection,
  FineDiningSection,
  GalleryPreviewSection,
  LocationSection,
  MeetingsEventsSection,
  PropertyHighlightsSection,
  WelcomeSection,
} from "@/components/home/HotelIntroduction";

export default function HomePage() {
  const mediaAvailability = getHeroMediaAvailability();

  const hotelJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_CONFIG.brand.fullName,
    url: HOTEL_CONFIG.domain.url,
    numberOfRooms: HOTEL_CONFIG.inventory.totalRooms,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${HOTEL_CONFIG.address.line1}, ${HOTEL_CONFIG.address.line2}`,
      addressLocality: HOTEL_CONFIG.brand.city,
      addressRegion: HOTEL_CONFIG.brand.state,
      postalCode: "440022",
      addressCountry: "IN",
    },
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: HOTEL_CONFIG.facilities.restaurant.name,
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: `${HOTEL_CONFIG.facilities.conferenceHall.name} (${HOTEL_CONFIG.facilities.conferenceHall.capacityPersons} Persons)`,
        value: true,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
      />
      {/* SECTION 02 – HERO VIDEO SECTION */}
      <HeroSection mediaAvailability={mediaAvailability} />
      {/* SECTION 03 – WELCOME TO ND SUITES */}
      <WelcomeSection />
      {/* SECTION 04 – PROPERTY HIGHLIGHTS */}
      <PropertyHighlightsSection />
      {/* SECTION 05 – FEATURED ROOMS */}
      <FeaturedRooms />
      {/* SECTION 06 – FINE DINING INTRODUCTION */}
      <FineDiningSection />
      {/* SECTION 07 – MEETINGS AND EVENTS */}
      <MeetingsEventsSection />
      {/* SECTION 08 – HOTEL GALLERY PREVIEW */}
      <GalleryPreviewSection />
      {/* SECTION 09 – LOCATION */}
      <LocationSection />
      {/* SECTION 10 – FINAL BOOKING CTA */}
      <FinalBookingCtaSection />
    </>
  );
}
