import Link from "next/link";
import { Mail, MapPin, ShieldAlert } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { PRIMARY_NAVIGATION } from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";
import { CallButton } from "@/components/common/CallButton";
import { Container } from "@/components/common/Container";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

interface FooterProps {
  logoAvailable: boolean;
}

export function Footer({ logoAvailable }: FooterProps) {
  const { categories } = HOTEL_CONFIG.inventory;
  const hasSocialLinks = Boolean(
    HOTEL_CONFIG.social.instagram || HOTEL_CONFIG.social.facebook
  );

  return (
    <footer className="border-t border-[#C69A43]/20 bg-[#080808] text-[#F5F1E8]">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="space-y-5 md:col-span-4">
            <BrandLogo logoAvailable={logoAvailable} size="footer" />
            <p className="max-w-sm text-sm leading-relaxed text-[#F5F1E8]/70">
              {HOTEL_CONFIG.brand.fullName} offers{" "}
              {HOTEL_CONFIG.inventory.totalRooms} guest rooms across{" "}
              {HOTEL_CONFIG.inventory.totalCategories} categories, a fine
              dining restaurant, and a{" "}
              {HOTEL_CONFIG.facilities.conferenceHall.capacityPersons}-person
              conference hall in Nagpur, Maharashtra.
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C69A43]">
              {HOTEL_CONFIG.brand.tagline}
            </p>

            {hasSocialLinks ? (
              <div className="flex flex-wrap gap-4 pt-1 text-xs uppercase tracking-[0.14em] text-[#F5F1E8]/75">
                {HOTEL_CONFIG.social.instagram ? (
                  <a
                    href={HOTEL_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E3C477]"
                  >
                    Instagram
                  </a>
                ) : null}
                {HOTEL_CONFIG.social.facebook ? (
                  <a
                    href={HOTEL_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E3C477]"
                  >
                    Facebook
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Quick Links */}
          <div className="space-y-4 md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C69A43]">
              Explore
            </h2>
            <ul className="space-y-2">
              {PRIMARY_NAVIGATION.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-[#F5F1E8]/75 transition-colors hover:text-[#E3C477]"
                  >
                    {item.id === "about" ? "About ND Suites" : item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book-now"
                  className="inline-flex min-h-[32px] items-center text-sm font-medium text-[#E3C477] transition-colors hover:text-[#FFFFFF]"
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Room Categories & Experiences */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C69A43]">
              Rooms &amp; Venues
            </h2>
            <ul className="space-y-2">
              {categories.map((room) => (
                <li key={room.slug}>
                  <Link
                    href={room.route}
                    className="inline-flex min-h-[32px] items-center justify-between gap-2 text-sm text-[#F5F1E8]/75 transition-colors hover:text-[#E3C477]"
                  >
                    <span>{room.name}</span>
                    <span className="text-xs text-[#C69A43]/80">
                      ({room.quantity})
                    </span>
                  </Link>
                </li>
              ))}
              <li className="border-t border-[#F5F1E8]/10 pt-2">
                <Link
                  href="/dining"
                  className="inline-flex min-h-[32px] items-center text-sm text-[#F5F1E8]/75 transition-colors hover:text-[#E3C477]"
                >
                  {HOTEL_CONFIG.facilities.restaurant.name}
                </Link>
              </li>
              <li>
                <Link
                  href="/meetings-events"
                  className="inline-flex min-h-[32px] items-center text-sm text-[#F5F1E8]/75 transition-colors hover:text-[#E3C477]"
                >
                  Conference Hall (
                  {HOTEL_CONFIG.facilities.conferenceHall.capacityPersons}{" "}
                  Persons)
                </Link>
              </li>
            </ul>
          </div>

          {/* Location, Contact & Draft Policies */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C69A43]">
              Location &amp; Contact
            </h2>

            <div className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F1E8]/80">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#C69A43]"
                aria-hidden="true"
              />
              <address className="not-italic">
                {HOTEL_CONFIG.address.line1}
                <br />
                {HOTEL_CONFIG.address.line2}
                <br />
                {HOTEL_CONFIG.address.cityPostal},{" "}
                {HOTEL_CONFIG.address.regionCountry}
              </address>
            </div>

            {!HOTEL_CONFIG.address.confirmedByOwner ? (
              <p className="flex items-center gap-2 text-xs text-[#F5F1E8]/55">
                <ShieldAlert
                  className="h-3.5 w-3.5 shrink-0 text-[#C69A43]/80"
                  aria-hidden="true"
                />
                <span>Address subject to final owner confirmation.</span>
              </p>
            ) : null}

            <div className="flex flex-col gap-2.5 pt-1">
              <CallButton className="w-full justify-start" />
              <WhatsAppButton
                pendingLabel="WhatsApp Booking Pending"
                className="w-full justify-start"
              />
              {HOTEL_CONFIG.contact.email ? (
                <a
                  href={`mailto:${HOTEL_CONFIG.contact.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#F5F1E8]/80 hover:text-[#E3C477]"
                >
                  <Mail className="h-4 w-4 text-[#C69A43]" aria-hidden="true" />
                  <span>{HOTEL_CONFIG.contact.email}</span>
                </a>
              ) : null}
            </div>

            {HOTEL_CONFIG.policiesPublished ? (
              <div className="border-t border-[#F5F1E8]/10 pt-4">
                <ul className="space-y-1.5">
                  {HOTEL_CONFIG.policyRoutes.map((policy) => (
                    <li key={policy.id}>
                      <Link
                        href={policy.href}
                        className="text-xs text-[#F5F1E8]/65 transition-colors hover:text-[#E3C477]"
                      >
                        {policy.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F5F1E8]/10 pt-8 text-xs text-[#F5F1E8]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>{HOTEL_CONFIG.brand.fullName} — Nagpur, Maharashtra, India</p>
          <p>
            Reference Domain:{" "}
            <span className="text-[#F5F1E8]/75">{HOTEL_CONFIG.domain.host}</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
