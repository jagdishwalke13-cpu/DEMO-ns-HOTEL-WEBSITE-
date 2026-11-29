import { ArrowRight } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { Button } from "./Button";
import { Container } from "./Container";
import { ImageWrapper } from "./ImageWrapper";

interface InnerPageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  badgeText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc?: string | null;
  imageAlt: string;
  imagePlaceholderLabel?: string;
}

export function InnerPageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  badgeText,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  imageSrc = null,
  imageAlt,
  imagePlaceholderLabel = "Property Photography Pending Client Delivery",
}: InnerPageHeroProps) {
  return (
    <section
      aria-labelledby="inner-hero-title"
      className="bg-[#080808] pt-24 pb-14 sm:pt-28 md:pb-20"
    >
      <Container>
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            {badgeText ? (
              <div className="inline-flex items-center border border-[#C69A43]/35 bg-[#121212] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E3C477]">
                {badgeText}
              </div>
            ) : null}

            <p className="nd-eyebrow">{eyebrow}</p>
            <h1 id="inner-hero-title" className="nd-heading-hero">
              {title}
            </h1>
            <div className="nd-divider-gold" aria-hidden="true" />
            <p className="nd-lead max-w-xl">{description}</p>

            {ctaLabel && ctaHref ? (
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href={ctaHref} variant="primary" size="lg">
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                {secondaryCtaLabel && secondaryCtaHref ? (
                  <Button
                    href={secondaryCtaHref}
                    variant="secondary"
                    size="lg"
                  >
                    {secondaryCtaLabel}
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <ImageWrapper
              src={imageSrc}
              alt={imageAlt}
              aspectRatio="4/3"
              priority
              placeholderLabel={imagePlaceholderLabel}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
