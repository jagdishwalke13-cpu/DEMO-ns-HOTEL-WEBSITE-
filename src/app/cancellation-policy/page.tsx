import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PolicyPageTemplate } from "@/components/common/PolicyPageTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "Cancellation Policy (Draft)",
  description:
    "Editable draft Cancellation Policy template for ND Suites by Sagar, pending owner review and approval.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <PolicyPageTemplate
      title="Cancellation Policy"
      breadcrumbLabel="Cancellation Policy (Draft)"
      intro="Draft template reserved for owner-approved cancellation windows, rescheduling terms, and refund rules."
      sections={[
        {
          id: "cancel-window",
          heading: "Cancellation Notice Period",
          placeholderBody:
            "To be confirmed by the hotel owner: specify the required notice period prior to check-in for room reservations and conference hall bookings.",
        },
        {
          id: "cancel-refunds",
          heading: "Refund & Modification Rules",
          placeholderBody:
            "To be confirmed by the hotel owner: specify any applicable retention fees, no-show terms, date modification rules, and refund timelines.",
        },
        {
          id: "cancel-events",
          heading: "Group & Conference Bookings",
          placeholderBody:
            "To be confirmed by the hotel owner: specify separate cancellation and rescheduling rules for multi-room blocks and 50-person conference hall reservations.",
        },
      ]}
    />
  );
}
