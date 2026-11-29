import {
  buildWhatsAppInquiryUrl,
  type WhatsAppBookingInquiry,
} from "./whatsapp";

export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}

export function getTelHref(phone: string | null): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned.length >= 6 ? `tel:${cleaned}` : null;
}

export function getWhatsAppHref(
  whatsappNumber: string | null,
  inquiry: WhatsAppBookingInquiry | string
): string | null {
  const payload: WhatsAppBookingInquiry =
    typeof inquiry === "string" ? { roomCategory: inquiry } : inquiry;
  return buildWhatsAppInquiryUrl(whatsappNumber, payload);
}

export function formatFullAddress(address: {
  line1: string;
  line2: string;
  cityPostal: string;
  regionCountry: string;
}): string {
  return `${address.line1}, ${address.line2}, ${address.cityPostal}, ${address.regionCountry}`;
}
