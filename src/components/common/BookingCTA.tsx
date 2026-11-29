import { MapPin } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { Button } from "./Button";
import { CallButton } from "./CallButton";
import { Container } from "./Container";
import { WhatsAppButton } from "./WhatsAppButton";

interface BookingCTAProps {
  eyebrow: string;
  heading: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  roomCategory?: string;
}

export function BookingCTA({
  eyebrow,
  heading,
  description,
  primaryHref = "/book-now",
  primaryLabel = "Enquire Now",
  roomCategory,
}: BookingCTAProps) {
  return (
    <section
      aria-label={heading}
      className="nd-section border-t border-[#C69A43]/25 bg-[#101010]"
    >
      <Container>
        <div className="nd-card grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="nd-eyebrow">{eyebrow}</p>
            <h2 className="nd-heading-section">{heading}</h2>
            <div className="nd-divider-gold" aria-hidden="true" />
            <p className="nd-body max-w-xl">{description}</p>
            <div className="flex items-start gap-2.5 text-xs text-[#F5F1E8]/70">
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
              href={primaryHref}
              variant="primary"
              size="lg"
              className="w-full"
            >
              {primaryLabel}
            </Button>
            {roomCategory ? (
              <WhatsAppButton
                roomCategory={roomCategory}
                label={`WhatsApp: ${roomCategory}`}
                pendingLabel={`WhatsApp Pending (${roomCategory})`}
                variant="secondary"
                className="w-full"
              />
            ) : null}
            <CallButton className="w-full justify-center" />
          </div>
        </div>
      </Container>
    </section>
  );
}
