import { MessageCircle } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppInquiryUrl,
  type WhatsAppBookingInquiry,
} from "@/lib/whatsapp";
import { Button } from "./Button";

interface WhatsAppButtonProps {
  label?: string;
  pendingLabel?: string;
  hideWhenUnconfigured?: boolean;
  inquiry?: WhatsAppBookingInquiry;
  roomCategory?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function WhatsAppButton({
  label = "WhatsApp Booking",
  hideWhenUnconfigured = true,
  inquiry,
  roomCategory = "General Stay Enquiry",
  variant = "primary",
  size = "md",
  className,
}: WhatsAppButtonProps) {
  const resolvedInquiry: WhatsAppBookingInquiry = inquiry ?? {
    roomCategory,
  };
  const message = buildWhatsAppInquiryMessage(resolvedInquiry);
  const waHref = buildWhatsAppInquiryUrl(
    HOTEL_CONFIG.contact.whatsappNumber,
    resolvedInquiry
  );

  if (!waHref) {
    if (hideWhenUnconfigured) return null;
    return null;
  }

  return (
    <Button
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      size={size}
      className={className}
      data-whatsapp-inquiry={message}
      aria-label={`Enquire on WhatsApp for ${resolvedInquiry.roomCategory}`}
    >
      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
