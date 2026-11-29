import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getDirectoryImages } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/common/Container";
import { ImageGallery } from "@/components/common/ImageGallery";
import { InnerPageHero } from "@/components/common/InnerPageHero";
import { SectionHeading } from "@/components/common/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "About ND Suites",
  description: `Learn about ${HOTEL_CONFIG.brand.fullName} on South Ambazari Road, Shraddhanand Peth, Nagpur — 30 guest rooms, fine dining restaurant, and 50-person conference hall.`,
  path: "/about",
});

export default function AboutPage() {
  const { about, brand, inventory, facilities } = HOTEL_CONFIG;
  const exteriorPhotos = getDirectoryImages("/images/hotel/exterior");
  const lobbyPhotos = getDirectoryImages("/images/hotel/lobby");
  const receptionPhotos = getDirectoryImages("/images/hotel/reception");
  const propertyImages = [
    ...exteriorPhotos.map((src) => ({ src, alt: `${brand.fullName} exterior`, caption: "Exterior" })),
    ...receptionPhotos.map((src) => ({ src, alt: `${brand.fullName} reception`, caption: "Reception" })),
    ...lobbyPhotos.map((src) => ({ src, alt: `${brand.fullName} lobby`, caption: "Lobby" })),
  ];

  const hasVerifiedStory = Boolean(
    about.establishmentYear ||
      about.hotelBackground ||
      about.brandStory ||
      about.managementIntroduction
  );

  const exploreLinks = [
    {
      title: "Rooms & Suites",
      detail: `${inventory.totalRooms} rooms across ${inventory.totalCategories} categories`,
      href: "/rooms",
    },
    {
      title: "Fine Dining Restaurant",
      detail: "On-property culinary experience & dining enquiries",
      href: "/dining",
    },
    {
      title: "Meetings & Events",
      detail: `Conference Hall with ${facilities.conferenceHall.capacityPersons}-person capacity`,
      href: "/meetings-events",
    },
    {
      title: "Property Gallery",
      detail: "Approved hotel videos & categorized photo spaces",
      href: "/gallery",
    },
    {
      title: "Contact & Location",
      detail: "Nagpur address, contact details & enquiry form",
      href: "/contact",
    },
  ];

  return (
    <div className="bg-[#080808]">
      {/* SECTION 01 – HERO */}
      <InnerPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        eyebrow="ABOUT ND SUITES BY SAGAR"
        title="Discover ND Suites."
        description={`A contemporary boutique hospitality destination in Shraddhanand Peth, ${brand.city}, offering ${inventory.totalRooms} guest rooms, fine dining, and dedicated conference space.`}
        ctaLabel="Explore Rooms"
        ctaHref="/rooms"
        secondaryCtaLabel="Contact Us"
        secondaryCtaHref="/contact"
        imageSrc={exteriorPhotos[0] ?? HOTEL_CONFIG.media.heroDesktopPoster}
        imageAlt={`${brand.fullName} architectural exterior in ${brand.city}`}
      />

      {/* SECTION 02 – OUR STORY (Editable & shown only when verified) */}
      <section
        aria-labelledby="story-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <SectionHeading
            headingId="story-heading"
            eyebrow="HERITAGE & LEADERSHIP"
            title="Our Story"
          />

          {hasVerifiedStory ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {about.establishmentYear ? (
                <div className="nd-card p-6">
                  <p className="nd-eyebrow">Established</p>
                  <p className="mt-2 font-serif text-3xl text-[#FFFFFF]">
                    {about.establishmentYear}
                  </p>
                </div>
              ) : null}
              {about.hotelBackground ? (
                <div className="nd-card p-6">
                  <p className="nd-eyebrow">Hotel Background</p>
                  <p className="nd-body mt-2">{about.hotelBackground}</p>
                </div>
              ) : null}
              {about.brandStory ? (
                <div className="nd-card p-6">
                  <p className="nd-eyebrow">Brand Story</p>
                  <p className="nd-body mt-2">{about.brandStory}</p>
                </div>
              ) : null}
              {about.managementIntroduction ? (
                <div className="nd-card p-6">
                  <p className="nd-eyebrow">Owner &amp; Management</p>
                  <p className="nd-body mt-2">{about.managementIntroduction}</p>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="nd-card mt-8 border-[#C69A43]/25 bg-[#080808] p-7">
              <p className="text-sm leading-relaxed text-[#F5F1E8]/75">
                Additional heritage notes and leadership profiles will be shared
                shortly once finalized by the ND Suites by Sagar team.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* SECTION 03 – HOSPITALITY EXPERIENCE */}
      <section
        aria-labelledby="experience-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <SectionHeading
            headingId="experience-heading"
            eyebrow="VERIFIED OFFERINGS"
            title="Hospitality Experience"
            description="Every core pillar of ND Suites by Sagar is designed around calm comfort and practical hospitality in Nagpur."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="nd-card p-7">
              <p className="nd-eyebrow">Accommodation</p>
              <h3 className="nd-heading-card mt-3">
                {inventory.totalRooms} Guest Rooms
              </h3>
              <p className="nd-body mt-3">
                Comprising 4 Suite Rooms, 3 Business Twin Rooms, 10 Oak Rooms,
                and 13 Maple Rooms.
              </p>
            </article>

            <article className="nd-card p-7">
              <p className="nd-eyebrow">Culinary</p>
              <h3 className="nd-heading-card mt-3">
                {facilities.restaurant.name}
              </h3>
              <p className="nd-body mt-3">{facilities.restaurant.summary}</p>
            </article>

            <article className="nd-card p-7">
              <p className="nd-eyebrow">Gatherings</p>
              <h3 className="nd-heading-card mt-3">
                {facilities.conferenceHall.name}
              </h3>
              <p className="nd-body mt-3">
                A dedicated venue accommodating up to{" "}
                {facilities.conferenceHall.capacityPersons} persons for meetings
                and business gatherings.
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* SECTION 04 – OUR PROPERTY */}
      <section
        aria-labelledby="property-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <SectionHeading
            headingId="property-heading"
            eyebrow="OUR PROPERTY"
            title="Spaces Across ND Suites"
            description={
              propertyImages.length > 0
                ? "Verified photographs of the property and guest arrival spaces."
                : "Authentic exterior, reception, and lobby photographs will appear here automatically once supplied."
            }
          />
          <div className="mt-10">
            <ImageGallery
              images={propertyImages}
              title="ND Suites Property"
              emptyPlaceholderLabels={[
                "Exterior Photography Pending",
                "Reception Desk Photography Pending",
                "Lobby Lounge Photography Pending",
              ]}
            />
          </div>
        </Container>
      </section>

      {/* SECTION 05 – OUR APPROACH */}
      <section
        aria-labelledby="approach-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <SectionHeading
            headingId="approach-heading"
            eyebrow="HOSPITALITY PHILOSOPHY"
            title="Our Approach"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.philosophy.map((item) => (
              <div
                key={item.id}
                className="border-l border-[#C69A43]/45 bg-[#101010] p-6"
              >
                <h3 className="font-serif text-2xl text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="nd-body mt-3">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 06 – EXPLORE ND SUITES */}
      <section
        aria-labelledby="explore-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <SectionHeading
            headingId="explore-heading"
            eyebrow="CONTINUE EXPLORING"
            title="Explore ND Suites"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {exploreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nd-card group flex flex-col justify-between p-6"
              >
                <div>
                  <h3 className="font-serif text-xl text-[#FFFFFF] transition-colors group-hover:text-[#E3C477]">
                    {link.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F5F1E8]/65">
                    {link.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C69A43] group-hover:text-[#E3C477]">
                  <span>Visit</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
