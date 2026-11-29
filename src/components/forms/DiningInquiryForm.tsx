"use client";

import { useState } from "react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { useTodayIso } from "@/lib/useTodayIso";
import {
  buildDiningInquiryMessage,
  buildWhatsAppUrlFromMessage,
} from "@/lib/whatsapp";
import { InquiryFormShell } from "./InquiryFormShell";

export function DiningInquiryForm() {
  const todayIso = useTodayIso();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [specialRequests, setSpecialRequests] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validatedPreview, setValidatedPreview] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!customerName.trim()) {
      setValidationError("Please enter your name.");
      setValidatedPreview(null);
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setValidationError("Please enter a valid phone number.");
      setValidatedPreview(null);
      return;
    }
    if (!preferredDate || (todayIso && preferredDate < todayIso)) {
      setValidationError("Please select a valid upcoming date.");
      setValidatedPreview(null);
      return;
    }
    if (!preferredTime.trim()) {
      setValidationError("Please select a preferred dining time.");
      setValidatedPreview(null);
      return;
    }
    const guestCount = Number(guests);
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      setValidationError("Please enter at least 1 guest.");
      setValidatedPreview(null);
      return;
    }

    setValidationError(null);
    const message = buildDiningInquiryMessage({
      customerName,
      phone,
      preferredDate,
      preferredTime,
      guests: guestCount,
      specialRequests,
    });
    setValidatedPreview(message);

    const waUrl = buildWhatsAppUrlFromMessage(
      HOTEL_CONFIG.contact.whatsappNumber,
      message
    );
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <InquiryFormShell
      id="dining-inquiry"
      eyebrow="DINING ENQUIRY"
      heading="Enquire About Fine Dining"
      intro="Submit your preferred dining date and party size to prepare a dining enquiry. Submitting this form does not automatically confirm a table reservation."
      onSubmit={handleSubmit}
      validationError={validationError}
      validatedPreview={validatedPreview}
      previewTitle="Dining Enquiry Ready (Not an Instant Confirmation)"
      submitLabel="Send Dining Enquiry via WhatsApp"
      disclaimer="Note: Dining timings and reservations are confirmed directly by ND Suites once the hotel WhatsApp number is configured."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dining-name"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Customer Name
          </label>
          <input
            id="dining-name"
            type="text"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              setValidationError(null);
            }}
            placeholder="Your full name"
            className="nd-input"
            required
          />
        </div>

        <div>
          <label
            htmlFor="dining-phone"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Phone Number
          </label>
          <input
            id="dining-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setValidationError(null);
            }}
            placeholder="+91 XXXXX XXXXX"
            className="nd-input"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="dining-date"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Preferred Date
          </label>
          <input
            id="dining-date"
            type="date"
            min={todayIso}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              setValidationError(null);
            }}
            className="nd-input [color-scheme:dark]"
            required
          />
        </div>

        <div>
          <label
            htmlFor="dining-time"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Preferred Time
          </label>
          <input
            id="dining-time"
            type="time"
            value={preferredTime}
            onChange={(e) => {
              setPreferredTime(e.target.value);
              setValidationError(null);
            }}
            className="nd-input [color-scheme:dark]"
            required
          />
        </div>

        <div>
          <label
            htmlFor="dining-guests"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Number of Guests
          </label>
          <input
            id="dining-guests"
            type="number"
            min={1}
            max={30}
            value={guests}
            onChange={(e) => {
              setGuests(e.target.value);
              setValidationError(null);
            }}
            className="nd-input"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="dining-requests"
          className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
        >
          Special Requests (Optional)
        </label>
        <textarea
          id="dining-requests"
          rows={3}
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Seating preference or dietary notes"
          className="nd-input min-h-[88px] resize-y"
        />
      </div>
    </InquiryFormShell>
  );
}
