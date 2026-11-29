"use client";

import { useState } from "react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { useTodayIso } from "@/lib/useTodayIso";
import {
  buildEventInquiryMessage,
  buildWhatsAppUrlFromMessage,
} from "@/lib/whatsapp";
import { InquiryFormShell } from "./InquiryFormShell";

export function EventInquiryForm() {
  const todayIso = useTodayIso();
  const [contactName, setContactName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [attendees, setAttendees] = useState("20");
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validatedPreview, setValidatedPreview] = useState<string | null>(null);

  const maxCapacity = HOTEL_CONFIG.facilities.conferenceHall.capacityPersons;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!contactName.trim()) {
      setValidationError("Please enter a contact name.");
      setValidatedPreview(null);
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setValidationError("Please enter a valid contact phone number.");
      setValidatedPreview(null);
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Please enter a valid email address or leave it blank.");
      setValidatedPreview(null);
      return;
    }
    if (!eventType.trim()) {
      setValidationError("Please specify the event or meeting type.");
      setValidatedPreview(null);
      return;
    }
    if (!preferredDate || (todayIso && preferredDate < todayIso)) {
      setValidationError("Please choose a valid upcoming event date.");
      setValidatedPreview(null);
      return;
    }
    const attendeeCount = Number(attendees);
    if (!Number.isFinite(attendeeCount) || attendeeCount < 1) {
      setValidationError("Please enter a valid number of attendees.");
      setValidatedPreview(null);
      return;
    }
    if (attendeeCount > maxCapacity) {
      setValidationError(
        `The Conference Hall capacity is up to ${maxCapacity} persons. Please adjust attendee count or clarify requirements.`
      );
      setValidatedPreview(null);
      return;
    }

    setValidationError(null);
    const message = buildEventInquiryMessage({
      contactName,
      organizationName,
      phone,
      email,
      eventType,
      preferredDate,
      attendees: attendeeCount,
      specialRequirements,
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
      id="event-inquiry"
      eyebrow="CONFERENCE HALL ENQUIRY"
      heading="Enquire About the Conference Hall"
      intro={`Share your meeting or event details for our ${maxCapacity}-person conference hall. Submitting an enquiry does not automatically reserve the venue.`}
      onSubmit={handleSubmit}
      validationError={validationError}
      validatedPreview={validatedPreview}
      previewTitle="Event Enquiry Ready (Venue Not Reserved Automatically)"
      submitLabel="Send Event Enquiry via WhatsApp"
      disclaimer="Availability, seating arrangement suitability, and facility arrangements are confirmed directly by ND Suites."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="event-contact-name"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Contact Name
          </label>
          <input
            id="event-contact-name"
            type="text"
            value={contactName}
            onChange={(e) => {
              setContactName(e.target.value);
              setValidationError(null);
            }}
            placeholder="Full name"
            className="nd-input"
            required
          />
        </div>

        <div>
          <label
            htmlFor="event-organization"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Organization Name (Optional)
          </label>
          <input
            id="event-organization"
            type="text"
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            placeholder="Company or organization"
            className="nd-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="event-phone"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Phone Number
          </label>
          <input
            id="event-phone"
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

        <div>
          <label
            htmlFor="event-email"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Email (Optional)
          </label>
          <input
            id="event-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setValidationError(null);
            }}
            placeholder="name@company.com"
            className="nd-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="event-type"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Event Type
          </label>
          <input
            id="event-type"
            type="text"
            value={eventType}
            onChange={(e) => {
              setEventType(e.target.value);
              setValidationError(null);
            }}
            placeholder="e.g. Executive Meeting"
            className="nd-input"
            required
          />
        </div>

        <div>
          <label
            htmlFor="event-date"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Preferred Event Date
          </label>
          <input
            id="event-date"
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
            htmlFor="event-attendees"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Number of Attendees (Max {maxCapacity})
          </label>
          <input
            id="event-attendees"
            type="number"
            min={1}
            max={maxCapacity}
            value={attendees}
            onChange={(e) => {
              setAttendees(e.target.value);
              setValidationError(null);
            }}
            className="nd-input"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="event-requirements"
          className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
        >
          Special Requirements (Optional)
        </label>
        <textarea
          id="event-requirements"
          rows={3}
          value={specialRequirements}
          onChange={(e) => setSpecialRequirements(e.target.value)}
          placeholder="Preferred layout inquiry, catering, or presentation needs"
          className="nd-input min-h-[88px] resize-y"
        />
      </div>
    </InquiryFormShell>
  );
}
