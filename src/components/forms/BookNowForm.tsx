"use client";

import { useState } from "react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { useTodayIso } from "@/lib/useTodayIso";
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppInquiryUrl,
} from "@/lib/whatsapp";
import { InquiryFormShell } from "./InquiryFormShell";

const BOOKING_CATEGORY_OPTIONS = [
  "Suite Room",
  "Business Twin Room",
  "Oak Room",
  "Maple Room",
  "Any Available Room",
] as const;

export function BookNowForm() {
  const todayIso = useTodayIso();
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [roomCategory, setRoomCategory] = useState<string>(
    BOOKING_CATEGORY_OPTIONS[0]
  );
  const [roomsCount, setRoomsCount] = useState("1");
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validatedPreview, setValidatedPreview] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!customerName.trim()) {
      setValidationError("Customer name is mandatory.");
      setValidatedPreview(null);
      return;
    }
    if (mobileNumber.replace(/\D/g, "").length < 7) {
      setValidationError("Please enter a valid mobile number.");
      setValidatedPreview(null);
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Please enter a valid email address or leave it blank.");
      setValidatedPreview(null);
      return;
    }
    if (!checkIn || (todayIso && checkIn < todayIso)) {
      setValidationError("Check-in must be today or a valid future date.");
      setValidatedPreview(null);
      return;
    }
    if (!checkOut || checkOut <= checkIn) {
      setValidationError("Check-out date must be later than check-in date.");
      setValidatedPreview(null);
      return;
    }
    const adultCount = Number(adults);
    const childCount = Number(children);
    if (!Number.isFinite(adultCount) || adultCount < 1) {
      setValidationError("Please enter at least 1 adult guest.");
      setValidatedPreview(null);
      return;
    }
    if (!Number.isFinite(childCount) || childCount < 0) {
      setValidationError("Number of children cannot be negative.");
      setValidatedPreview(null);
      return;
    }
    const roomQty = Number(roomsCount);
    if (!Number.isFinite(roomQty) || roomQty < 1 || roomQty > 30) {
      setValidationError("Please enter a valid number of rooms (1–30).");
      setValidatedPreview(null);
      return;
    }

    setValidationError(null);
    const payload = {
      roomCategory,
      checkIn,
      checkOut,
      adults: adultCount,
      children: childCount,
      roomsCount: roomQty,
      customerName,
      customerPhone: mobileNumber,
      customerEmail: email,
      specialRequirements,
    };
    const message = buildWhatsAppInquiryMessage(payload);
    setValidatedPreview(message);

    const waUrl = buildWhatsAppInquiryUrl(
      HOTEL_CONFIG.contact.whatsappNumber,
      payload
    );
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <InquiryFormShell
      id="book-now-form"
      eyebrow="RESERVATION REQUEST"
      heading="Submit a Booking Enquiry"
      intro="Your booking request will be reviewed by the hotel team. Availability and pricing will be confirmed directly by ND Suites."
      onSubmit={handleSubmit}
      validationError={validationError}
      validatedPreview={validatedPreview}
      previewTitle="Booking Request Validated (Pending ND Suites Confirmation)"
      submitLabel="Send Booking Request via WhatsApp"
      disclaimer="This form prepares a WhatsApp reservation enquiry using the centralized hotel configuration and does not confirm live room availability or process payments."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="book-name"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Customer Name *
          </label>
          <input
            id="book-name"
            type="text"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              setValidationError(null);
            }}
            placeholder="Full name"
            className="nd-input"
            required
          />
        </div>

        <div>
          <label
            htmlFor="book-mobile"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Mobile Number *
          </label>
          <input
            id="book-mobile"
            type="tel"
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              setValidationError(null);
            }}
            placeholder="+91 XXXXX XXXXX"
            className="nd-input"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="book-email"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Email (Optional)
          </label>
          <input
            id="book-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setValidationError(null);
            }}
            placeholder="name@example.com"
            className="nd-input"
          />
        </div>

        <div>
          <label
            htmlFor="book-category"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Preferred Room Category
          </label>
          <select
            id="book-category"
            value={roomCategory}
            onChange={(e) => setRoomCategory(e.target.value)}
            className="nd-input"
          >
            {BOOKING_CATEGORY_OPTIONS.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-[#121212] text-[#F5F1E8]"
              >
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="book-checkin"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Check-in Date *
          </label>
          <input
            id="book-checkin"
            type="date"
            min={todayIso}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              setValidationError(null);
            }}
            className="nd-input [color-scheme:dark]"
            required
          />
        </div>

        <div>
          <label
            htmlFor="book-checkout"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Check-out Date *
          </label>
          <input
            id="book-checkout"
            type="date"
            min={checkIn || todayIso}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setValidationError(null);
            }}
            className="nd-input [color-scheme:dark]"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="book-adults"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Number of Adults
          </label>
          <input
            id="book-adults"
            type="number"
            min={1}
            max={20}
            value={adults}
            onChange={(e) => {
              setAdults(e.target.value);
              setValidationError(null);
            }}
            className="nd-input"
            required
          />
        </div>

        <div>
          <label
            htmlFor="book-children"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Number of Children
          </label>
          <input
            id="book-children"
            type="number"
            min={0}
            max={20}
            value={children}
            onChange={(e) => {
              setChildren(e.target.value);
              setValidationError(null);
            }}
            className="nd-input"
          />
        </div>

        <div>
          <label
            htmlFor="book-rooms-count"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Number of Rooms
          </label>
          <input
            id="book-rooms-count"
            type="number"
            min={1}
            max={30}
            value={roomsCount}
            onChange={(e) => {
              setRoomsCount(e.target.value);
              setValidationError(null);
            }}
            className="nd-input"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="book-requirements"
          className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
        >
          Special Requirements (Optional)
        </label>
        <textarea
          id="book-requirements"
          rows={3}
          value={specialRequirements}
          onChange={(e) => setSpecialRequirements(e.target.value)}
          placeholder="Arrival notes or room preferences"
          className="nd-input min-h-[88px] resize-y"
        />
      </div>
    </InquiryFormShell>
  );
}
