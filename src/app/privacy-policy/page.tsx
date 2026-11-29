import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PolicyPageTemplate } from "@/components/common/PolicyPageTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description:
    "Editable draft Privacy Policy template for ND Suites by Sagar, pending owner review and approval.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageTemplate
      title="Privacy Policy"
      breadcrumbLabel="Privacy Policy (Draft)"
      intro="Draft template outlining areas for owner review regarding enquiry data and website privacy practices."
      sections={[
        {
          id: "privacy-collection",
          heading: "Enquiry Information Collected",
          placeholderBody:
            "To be confirmed by the hotel owner: specify what personal details (such as name, phone number, email address, and stay dates) are collected via direct enquiry forms or WhatsApp communication.",
        },
        {
          id: "privacy-usage",
          heading: "Purpose & Retention",
          placeholderBody:
            "To be confirmed by the hotel owner: specify how enquiry information is used to respond to accommodation, dining, and conference hall requests, and how long records are retained.",
        },
        {
          id: "privacy-contact",
          heading: "Privacy Contact Details",
          placeholderBody:
            "To be confirmed by the hotel owner: add the designated privacy contact email address and reception telephone number once official contact channels are finalized.",
        },
      ]}
    />
  );
}
