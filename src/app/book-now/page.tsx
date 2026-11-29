import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CallButton } from "@/components/common/CallButton";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BookNowForm } from "@/components/forms/BookNowForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Now",
  description: `Submit a room booking enquiry for ${HOTEL_CONFIG.brand.fullName} in Nagpur across Suite, Business Twin, Oak, and Maple Rooms.`,
  path: "/book-now",
});

export default function BookNowPage() {
  const { inventory, brand } = HOTEL_CONFIG;

  return (
    <div className="bg-[#080808] pt-24 pb-20 sm:pt-28">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Book Now" },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              as="h1"
              eyebrow="RESERVATIONS ENQUIRY"
              title="Book Your Stay"
              description={`Your booking request will be reviewed by the hotel team. Availability and pricing will be confirmed directly by ${brand.shortName}.`}
            />

            <div className="nd-card space-y-4 p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C69A43]">
                Verified Room Categories ({inventory.totalRooms} Rooms Total)
              </p>
              <ul className="divide-y divide-[#F5F1E8]/10 text-sm">
                {inventory.categories.map((room) => (
                  <li
                    key={room.slug}
                    className="flex items-center justify-between py-2.5"
                  >
                    <Link
                      href={room.route}
                      className="text-[#F5F1E8] transition-colors hover:text-[#E3C477]"
                    >
                      {room.name}
                    </Link>
                    <span className="text-xs text-[#C69A43]">
                      {room.quantity} {room.quantity === 1 ? "Room" : "Rooms"}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-[0.16em] text-[#E3C477]"
              >
                <span>Compare All Categories</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {HOTEL_CONFIG.contact.receptionPhone ? (
              <div className="nd-card space-y-3 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C69A43]">
                  Direct Reception Desk
                </p>
                <CallButton className="w-full" />
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            <BookNowForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
