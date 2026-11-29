import { ExternalLink, MapPin, ShieldAlert } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { Button } from "./Button";

export function MapEmbed() {
  const { address, brand } = HOTEL_CONFIG;
  const canRenderMap = Boolean(
    address.mapsVerified && address.googleMapsEmbedUrl
  );

  if (!canRenderMap) {
    return (
      <div
        data-map-status="pending-verification"
        className="nd-card flex flex-col justify-between gap-6 border-[#C69A43]/25 bg-[#111111] p-7 sm:p-10"
      >
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 border border-[#C69A43]/35 bg-[#080808] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E3C477]">
            <ShieldAlert className="h-3.5 w-3.5 text-[#C69A43]" aria-hidden="true" />
            <span>Map Pin Pending Owner Verification</span>
          </div>

          <h3 className="nd-heading-card">Location &amp; Directions</h3>

          <div className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F1E8]/85">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-[#C69A43]"
              aria-hidden="true"
            />
            <address className="not-italic">
              {address.line1}, {address.line2}, {address.cityPostal},{" "}
              {address.regionCountry}
            </address>
          </div>

          <p className="nd-body max-w-2xl text-sm">
            To avoid showing an approximate or inaccurate map marker, the
            interactive Google Map and external Get Directions link remain
            hidden until the exact property pin is verified with the hotel
            owner.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div data-map-status="verified" className="space-y-4">
      <div className="nd-image-frame aspect-[16/9] w-full">
        <iframe
          src={address.googleMapsEmbedUrl!}
          title={`${brand.fullName} Google Map Location`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>

      {address.googleMapsUrl ? (
        <div>
          <Button
            href={address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="md"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
