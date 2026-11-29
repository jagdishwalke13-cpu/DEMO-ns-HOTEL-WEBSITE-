import type { Metadata } from "next";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getDirectoryImages } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { CallButton } from "@/components/common/CallButton";
import { ContactInformation } from "@/components/common/ContactInformation";
import { Container } from "@/components/common/Container";
import { InnerPageHero } from "@/components/common/InnerPageHero";
import { MapEmbed } from "@/components/common/MapEmbed";
import { SectionHeading } from "@/components/common/SectionHeading";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: `Contact ${HOTEL_CONFIG.brand.fullName} at Plot Number 2A/2B, Shraddhanand Peth, South Ambazari Road, Opposite Anna Idili, Nagpur – 440022, Maharashtra, India.`,
  path: "/contact",
});

export default function ContactPage() {
  const receptionPhotos = getDirectoryImages("/images/hotel/reception");
  const hasAnyContactChannel = Boolean(
    HOTEL_CONFIG.contact.receptionPhone || HOTEL_CONFIG.contact.whatsappNumber
  );

  return (
    <div className="bg-[#080808]">
      {/* SECTION 01 – CONTACT HERO */}
      <InnerPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        eyebrow="REACH OUT TO US"
        title="We Would Love to Hear From You."
        description={`Connect with ${HOTEL_CONFIG.brand.fullName} in Shraddhanand Peth, South Ambazari Road, Nagpur for stay, dining, or conference hall enquiries.`}
        ctaLabel="Send a Message"
        ctaHref="#contact-form"
        secondaryCtaLabel="Book Now Enquiry"
        secondaryCtaHref="/book-now"
        imageSrc={receptionPhotos[0] ?? HOTEL_CONFIG.media.heroDesktopPoster}
        imageAlt={`${HOTEL_CONFIG.brand.fullName} reception and entrance`}
      />

      {/* SECTION 02 – CONTACT DETAILS */}
      <section
        aria-labelledby="contact-details-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <SectionHeading
            headingId="contact-details-heading"
            eyebrow="CONTACT INFORMATION"
            title="Property & Reception Details"
            description="Only owner-verified details are published below. Reception phone, WhatsApp, email, and timings remain clearly marked until confirmed."
          />
          <div className="mt-10">
            <ContactInformation />
          </div>
        </Container>
      </section>

      {/* SECTION 03 – GOOGLE MAPS & SECTION 04 – DIRECTIONS */}
      <section
        aria-labelledby="map-heading"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#080808]"
      >
        <Container>
          <SectionHeading
            headingId="map-heading"
            eyebrow="DIRECTIONS & MAP"
            title="Verified Property Location"
          />
          <div className="mt-8">
            <MapEmbed />
          </div>
        </Container>
      </section>

      {/* SECTION 05 – CONTACT FORM */}
      <section
        aria-label="General Contact Form"
        className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <ContactForm />
          </div>
        </Container>
      </section>

      {/* SECTION 06 – FINAL CONTACT CTA */}
      <section
        aria-labelledby="contact-final-heading"
        className="nd-section border-t border-[#C69A43]/25 bg-[#080808]"
      >
        <Container>
          <div className="nd-card flex flex-col justify-between gap-6 p-7 sm:p-10 md:flex-row md:items-center">
            <div className="space-y-3">
              <p className="nd-eyebrow">DIRECT CHANNELS</p>
              <h2 id="contact-final-heading" className="nd-heading-card">
                Prefer to speak with reception directly?
              </h2>
              <p className="text-xs text-[#F5F1E8]/65">
                {hasAnyContactChannel
                  ? "Use the verified call or WhatsApp actions alongside this section."
                  : "Direct Call Reception and WhatsApp actions will become active as soon as valid contact numbers are configured by the hotel owner."}
              </p>
            </div>

            {hasAnyContactChannel ? (
              <div className="flex flex-col gap-3 sm:flex-row">
                <CallButton hideWhenUnconfigured />
                <WhatsAppButton hideWhenUnconfigured />
              </div>
            ) : (
              <div className="border border-[#C69A43]/25 bg-[#121212] px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#F5F1E8]/70">
                Direct Enquiries via Contact Form
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
