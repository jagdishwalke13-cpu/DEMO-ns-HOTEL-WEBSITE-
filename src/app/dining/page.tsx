import type { Metadata } from "next";
import { Clock, UtensilsCrossed } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getDirectoryImages } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { BookingCTA } from "@/components/common/BookingCTA";
import { Container } from "@/components/common/Container";
import { ImageGallery } from "@/components/common/ImageGallery";
import { InnerPageHero } from "@/components/common/InnerPageHero";
import { RestaurantMenu } from "@/components/common/RestaurantMenu";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DiningInquiryForm } from "@/components/forms/DiningInquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Fine Dining Restaurant",
  description: `Discover fine dining at ${HOTEL_CONFIG.brand.fullName} in Nagpur. Explore our on-property restaurant overview and submit a dining enquiry.`,
  path: "/dining",
});

export default function DiningPage() {
  const { restaurant } = HOTEL_CONFIG.facilities;
  const restaurantImages = getDirectoryImages(restaurant.assetDirectory);
  const heroPhoto = restaurantImages[0] ?? null;

  return (
    <div className="bg-[#080808]">
      {/* SECTION 01 – RESTAURANT HERO */}
      <InnerPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dining" },
        ]}
        eyebrow="CULINARY HOSPITALITY"
        title="Fine Dining at ND Suites"
        description={restaurant.summary}
        badgeText="On-Property Fine Dining Restaurant"
        ctaLabel="Explore Dining"
        ctaHref="#dining-intro"
        secondaryCtaLabel="Dining Enquiry"
        secondaryCtaHref="#dining-inquiry"
        imageSrc={heroPhoto}
        imageAlt={`${restaurant.name} at ${HOTEL_CONFIG.brand.fullName}`}
        imagePlaceholderLabel="Restaurant Photography Pending Client Delivery"
      />

      {/* SECTION 02 – RESTAURANT INTRODUCTION */}
      <section
        id="dining-intro"
        aria-labelledby="dining-intro-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeading
                headingId="dining-intro-heading"
                eyebrow="THE DINING EXPERIENCE"
                title="Welcoming hospitality at the table."
                description="ND Suites by Sagar includes one dedicated fine dining restaurant on property in Shraddhanand Peth, Nagpur, complementing our 30 guest rooms and 50-person conference hall."
              />
            </div>
            <div className="nd-card space-y-3 p-7 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                <span>Verified Facility Status</span>
              </div>
              <p className="font-serif text-2xl text-[#FFFFFF]">
                {restaurant.count} Fine Dining Restaurant
              </p>
              <p className="text-xs leading-relaxed text-[#F5F1E8]/65">
                Cuisine highlights, chef profiles, and curated menu details are
                reserved until confirmed directly by the hotel owner.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 03 – RESTAURANT GALLERY */}
      <section
        aria-labelledby="dining-gallery-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <SectionHeading
            headingId="dining-gallery-heading"
            eyebrow="RESTAURANT GALLERY"
            title="Atmosphere & Setting"
            description={
              restaurantImages.length > 0
                ? "Select any restaurant photograph to inspect it in full screen."
                : "Interior and culinary imagery for our fine dining venue."
            }
          />
          <div className="mt-10">
            <ImageGallery
              images={restaurantImages.map((src, idx) => ({
                src,
                alt: `${restaurant.name} photograph ${idx + 1}`,
                caption: restaurant.name,
              }))}
              title={restaurant.name}
              emptyPlaceholderLabels={[
                "Restaurant Interior Photo Pending",
                "Dining Table Setting Pending",
                "Evening Ambience Photo Pending",
              ]}
            />
          </div>
        </Container>
      </section>

      {/* SECTION 04 – FOOD MENU (Hidden automatically while menuCategories is empty) */}
      <RestaurantMenu categories={restaurant.menuCategories} />

      {/* SECTION 05 – DINING INFORMATION */}
      <section
        aria-labelledby="dining-info-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <div className="nd-card flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Dining Information</span>
              </div>
              <h2 id="dining-info-heading" className="nd-heading-card">
                Opening Hours &amp; Menu Details
              </h2>
              <p className="text-sm text-[#F5F1E8]/70">
                {restaurant.timings
                  ? restaurant.timings
                  : "Restaurant operating hours and full menu items will be published once confirmed by the hotel owner."}
              </p>
            </div>
            {restaurant.seatingCapacity ? (
              <div className="border border-[#C69A43]/30 bg-[#080808] px-5 py-3 text-sm text-[#E3C477]">
                {restaurant.seatingCapacity}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* SECTION 06 – DINING INQUIRY */}
      <section
        aria-label="Dining Enquiry Form"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <DiningInquiryForm />
          </div>
        </Container>
      </section>

      {/* SECTION 07 – FINAL CTA */}
      <BookingCTA
        eyebrow="DINING & STAY ASSISTANCE"
        heading="Contact ND Suites About Dining"
        description="Plan a dining visit or combine your table enquiry with an overnight stay in Nagpur."
        primaryHref="/contact"
        primaryLabel="Contact the Hotel"
      />
    </div>
  );
}
