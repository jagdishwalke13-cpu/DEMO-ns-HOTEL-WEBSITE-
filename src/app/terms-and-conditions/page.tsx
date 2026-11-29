import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PolicyPageTemplate } from "@/components/common/PolicyPageTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions (Draft)",
  description:
    "Editable draft Terms and Conditions template for ND Suites by Sagar, pending owner review and approval.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <PolicyPageTemplate
      title="Terms & Conditions"
      breadcrumbLabel="Terms & Conditions (Draft)"
      intro="Draft template outlining key operational and reservation terms awaiting hotel owner confirmation."
      sections={[
        {
          id: "terms-enquiries",
          heading: "Enquiries & Reservation Confirmation",
          placeholderBody:
            "To be confirmed by the hotel owner: specify how booking enquiries are confirmed, whether advance deposits apply, and accepted payment methods.",
        },
        {
          id: "terms-checkin",
          heading: "Check-In, Check-Out & Identification",
          placeholderBody:
            "To be confirmed by the hotel owner: specify standard check-in and check-out times, early/late arrival terms, and mandatory government-issued photo ID requirements.",
        },
        {
          id: "terms-property",
          heading: "Property & Event Guidelines",
          placeholderBody:
            "To be confirmed by the hotel owner: specify guest conduct, visitor rules, smoking policy, and conference hall usage terms.",
        },
      ]}
    />
  );
}
