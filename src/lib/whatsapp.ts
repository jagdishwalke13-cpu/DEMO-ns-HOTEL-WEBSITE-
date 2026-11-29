export interface WhatsAppBookingInquiry {
  roomCategory: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number | string;
  adults?: number | string;
  children?: number | string;
  roomsCount?: number | string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  specialRequirements?: string;
}

export interface WhatsAppDiningInquiry {
  customerName: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  guests: number | string;
  specialRequests?: string;
}

export interface WhatsAppEventInquiry {
  contactName: string;
  organizationName?: string;
  phone: string;
  email?: string;
  eventType: string;
  preferredDate: string;
  attendees: number | string;
  specialRequirements?: string;
}

export interface WhatsAppGeneralContact {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function normalizeWhatsAppDigits(phone: string | null): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 ? digits : null;
}

export function buildWhatsAppUrlFromMessage(
  whatsappNumber: string | null,
  message: string
): string | null {
  const digits = normalizeWhatsAppDigits(whatsappNumber);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppInquiryMessage(
  inquiry: WhatsAppBookingInquiry
): string {
  const checkIn = inquiry.checkIn?.trim() || "To be confirmed";
  const checkOut = inquiry.checkOut?.trim() || "To be confirmed";
  const guests =
    inquiry.guests !== undefined && String(inquiry.guests).trim() !== ""
      ? String(inquiry.guests).trim()
      : inquiry.adults !== undefined
        ? `${inquiry.adults} Adult(s)${
            inquiry.children && Number(inquiry.children) > 0
              ? `, ${inquiry.children} Child(ren)`
              : ""
          }`
        : "To be confirmed";
  const customerName = inquiry.customerName?.trim() || "Guest";
  const customerPhone = inquiry.customerPhone?.trim() || "To be provided";

  const lines = [
    "Hello ND Suites,",
    "",
    "I would like to enquire about a room booking.",
    "",
    `Room Category: ${inquiry.roomCategory}`,
    `Check-in: ${checkIn}`,
    `Check-out: ${checkOut}`,
    `Number of Guests: ${guests}`,
  ];

  if (inquiry.roomsCount) {
    lines.push(`Number of Rooms: ${inquiry.roomsCount}`);
  }

  lines.push(`Customer Name: ${customerName}`);
  lines.push(`Contact Number: ${customerPhone}`);

  if (inquiry.customerEmail?.trim()) {
    lines.push(`Email: ${inquiry.customerEmail.trim()}`);
  }
  if (inquiry.specialRequirements?.trim()) {
    lines.push(`Special Requirements: ${inquiry.specialRequirements.trim()}`);
  }

  lines.push(
    "",
    "Please share room availability and pricing details.",
    "",
    "Thank you."
  );

  return lines.join("\n");
}

export function buildWhatsAppInquiryUrl(
  whatsappNumber: string | null,
  inquiry: WhatsAppBookingInquiry
): string | null {
  return buildWhatsAppUrlFromMessage(
    whatsappNumber,
    buildWhatsAppInquiryMessage(inquiry)
  );
}

export function buildDiningInquiryMessage(
  inquiry: WhatsAppDiningInquiry
): string {
  const lines = [
    "Hello ND Suites,",
    "",
    "I would like to submit a Fine Dining Restaurant enquiry.",
    "",
    `Customer Name: ${inquiry.customerName.trim()}`,
    `Phone Number: ${inquiry.phone.trim()}`,
    `Preferred Date: ${inquiry.preferredDate}`,
    `Preferred Time: ${inquiry.preferredTime}`,
    `Number of Guests: ${inquiry.guests}`,
  ];
  if (inquiry.specialRequests?.trim()) {
    lines.push(`Special Requests: ${inquiry.specialRequests.trim()}`);
  }
  lines.push("", "Please let me know availability and dining details.", "", "Thank you.");
  return lines.join("\n");
}

export function buildEventInquiryMessage(
  inquiry: WhatsAppEventInquiry
): string {
  const lines = [
    "Hello ND Suites,",
    "",
    "I would like to enquire about the Conference Hall (50-Person Capacity).",
    "",
    `Contact Name: ${inquiry.contactName.trim()}`,
  ];
  if (inquiry.organizationName?.trim()) {
    lines.push(`Organization: ${inquiry.organizationName.trim()}`);
  }
  lines.push(`Phone Number: ${inquiry.phone.trim()}`);
  if (inquiry.email?.trim()) {
    lines.push(`Email: ${inquiry.email.trim()}`);
  }
  lines.push(
    `Event Type: ${inquiry.eventType.trim()}`,
    `Preferred Event Date: ${inquiry.preferredDate}`,
    `Number of Attendees: ${inquiry.attendees}`
  );
  if (inquiry.specialRequirements?.trim()) {
    lines.push(`Special Requirements: ${inquiry.specialRequirements.trim()}`);
  }
  lines.push("", "Please share availability and event arrangements.", "", "Thank you.");
  return lines.join("\n");
}

export function buildContactInquiryMessage(
  inquiry: WhatsAppGeneralContact
): string {
  return [
    "Hello ND Suites,",
    "",
    `Subject: ${inquiry.subject.trim()}`,
    `Name: ${inquiry.name.trim()}`,
    `Email: ${inquiry.email.trim()}`,
    `Phone: ${inquiry.phone.trim()}`,
    "",
    inquiry.message.trim(),
  ].join("\n");
}
