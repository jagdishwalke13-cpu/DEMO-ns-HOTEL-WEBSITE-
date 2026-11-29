import { ArrowRight } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import type { HeroMediaAvailability } from "@/lib/media";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { HeroVideo } from "./HeroVideo";

interface HeroSectionProps {
  mediaAvailability: HeroMediaAvailability;
}

export function HeroSection({ mediaAvailability }: HeroSectionProps) {
  const { hero, media, brand, inventory } = HOTEL_CONFIG;

  return (
    <section
      id="hero"
      aria-label={`${brand.fullName} Hero`}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#080808] md:justify-center"
    >
      <HeroVideo
        desktopVideoSrc={media.heroDesktopVideo}
        mobileVideoSrc={media.heroMobileVideo}
        desktopPosterSrc={media.heroDesktopPoster}
        mobilePosterSrc={media.heroMobilePoster}
        desktopVideoAvailable={mediaAvailability.desktopVideoAvailable}
        mobileVideoAvailable={mediaAvailability.mobileVideoAvailable}
        desktopPosterAvailable={mediaAvailability.desktopPosterAvailable}
        mobilePosterAvailable={mediaAvailability.mobilePosterAvailable}
        alt={`${brand.fullName} hotel entrance and facade in ${brand.city}`}
      />

      {/* Contrast overlays: mobile preserves upper architectural framing; desktop frames left editorial stack */}
      <div
        className="nd-overlay-hero-mobile md:nd-overlay-hero-desktop pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <Container className="relative z-10 pt-28 pb-10 sm:pb-12 md:pt-32 md:pb-20">
        <div className="max-w-xl space-y-5 [text-shadow:0_2px_18px_rgba(8,8,8,0.75)] md:max-w-2xl md:space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C69A43]" aria-hidden="true" />
            <p className="nd-eyebrow text-[11px] font-semibold text-[#E3C477] sm:text-xs">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="nd-heading-hero text-[clamp(2.15rem,4.3vw,4.1rem)] leading-[1.08]">
            {hero.headline}
          </h1>

          <p className="nd-lead max-w-lg text-[15px] text-[#F5F1E8]/90 sm:text-base md:text-lg">
            {hero.description}
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>

          {/* Minimal verified property summary bar */}
          <dl className="grid grid-cols-3 gap-4 border-t border-[#F5F1E8]/15 pt-5 text-left md:max-w-lg md:pt-6">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.18em] text-[#C69A43]">
                Inventory
              </dt>
              <dd className="mt-1 font-serif text-lg text-[#FFFFFF] sm:text-xl">
                {inventory.totalRooms} Rooms
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.18em] text-[#C69A43]">
                Dining
              </dt>
              <dd className="mt-1 font-serif text-lg text-[#FFFFFF] sm:text-xl">
                Fine Dining
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.18em] text-[#C69A43]">
                Conference
              </dt>
              <dd className="mt-1 font-serif text-lg text-[#FFFFFF] sm:text-xl">
                50 Persons
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
