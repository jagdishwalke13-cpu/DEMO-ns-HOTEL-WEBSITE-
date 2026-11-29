import { HOTEL_CONFIG } from "@/config/hotel";
import { Breadcrumbs } from "./Breadcrumbs";
import { Container } from "./Container";

export interface PolicyDraftSection {
  id: string;
  heading: string;
  placeholderBody: string;
}

interface PolicyPageTemplateProps {
  title: string;
  breadcrumbLabel: string;
  intro: string;
  sections: PolicyDraftSection[];
}

export function PolicyPageTemplate({
  title,
  breadcrumbLabel,
  intro,
  sections,
}: PolicyPageTemplateProps) {
  return (
    <div className="bg-[#080808] pt-24 pb-20 sm:pt-28">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: breadcrumbLabel.replace(/\s*\(Draft\)/i, "") },
          ]}
        />

        <div className="mx-auto max-w-4xl space-y-8">
          <div className="space-y-4">
            <p className="nd-eyebrow">HOTEL INFORMATION</p>
            <h1 className="nd-heading-hero">{title}</h1>
            <div className="nd-divider-gold" aria-hidden="true" />
            <p className="nd-lead">{intro}</p>
          </div>

          <div className="border border-[#C69A43]/25 bg-[#121212] p-6 text-sm leading-relaxed text-[#F5F1E8]/80">
            Official {title.toLowerCase()} details for{" "}
            {HOTEL_CONFIG.brand.fullName} will be published here once confirmed
            by hotel management. For immediate clarification regarding bookings
            or stays, please reach out through our{" "}
            <a href="/contact" className="text-[#E3C477] underline">
              Contact page
            </a>
            .
          </div>

          {HOTEL_CONFIG.policiesPublished ? (
            <div className="space-y-6">
              {sections.map((section) => (
                <section
                  key={section.id}
                  aria-labelledby={section.id}
                  className="nd-card p-6 sm:p-8"
                >
                  <h2 id={section.id} className="nd-heading-card">
                    {section.heading}
                  </h2>
                  <p className="nd-body mt-3">{section.placeholderBody}</p>
                </section>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}
