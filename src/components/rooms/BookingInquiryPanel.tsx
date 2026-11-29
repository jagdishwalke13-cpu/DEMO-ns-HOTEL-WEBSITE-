"use client";

import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import {
  HOTEL_CONFIG,
  ROOM_CATEGORIES,
  type RoomCategorySlug,
} from "@/config/hotel";
import { useTodayIso } from "@/lib/useTodayIso";
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppInquiryUrl,
} from "@/lib/whatsapp";
import { CallButton } from "@/components/common/CallButton";

interface BookingInquiryPanelProps {
  defaultCategorySlug?: RoomCategorySlug;
  allowCategorySelection?: boolean;
  heading?: string;
}

export function BookingInquiryPanel({
  defaultCategorySlug = "suite-rooms",
  allowCategorySelection = true,
  heading = "Room Booking Enquiry",
}: BookingInquiryPanelProps) {
  const todayIso = useTodayIso();
  const [selectedSlug, setSelectedSlug] =
    useState<RoomCategorySlug>(defaultCategorySlug);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validatedPreview, setValidatedPreview] = useState<string | null>(null);

  const selectedCategory = useMemo(
    () =>
      ROOM_CATEGORIES.find((cat) => cat.slug === selectedSlug) ??
      ROOM_CATEGORIES[0],
    [selectedSlug]
  );

  const inquiryPayload = useMemo(
    () => ({
      roomCategory: selectedCategory.name,
      checkIn,
      checkOut,
      guests,
      customerName,
      customerPhone,
    }),
    [selectedCategory.name, checkIn, checkOut, guests, customerName, customerPhone]
  );

  const whatsappUrl = buildWhatsAppInquiryUrl(
    HOTEL_CONFIG.contact.whatsappNumber,
    inquiryPayload
  );

  const isWhatsAppConfigured = Boolean(whatsappUrl);

  const validateForm = (): string | null => {
    if (!checkIn) return "Please select a check-in date.";
    if (!checkOut) return "Please select a check-out date.";
    if (checkOut <= checkIn) {
      return "Check-out date must be later than the check-in date.";
    }
    const guestCount = Number(guests);
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      return "Please enter at least 1 guest.";
    }
    if (!customerName.trim()) return "Please enter your full name.";
    if (customerPhone.trim().length < 7) {
      return "Please enter a valid contact number.";
    }
    return null;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const error = validateForm();
    if (error) {
      setValidationError(error);
      setValidatedPreview(null);
      return;
    }

    setValidationError(null);
    const message = buildWhatsAppInquiryMessage(inquiryPayload);
    setValidatedPreview(message);

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      id="booking-panel"
      className="nd-card border-[#C69A43]/25 bg-[#121212] p-6 sm:p-9"
    >
      <div className="space-y-2 border-b border-[#F5F1E8]/10 pb-6">
        <p className="nd-eyebrow">RESERVATION ENQUIRY</p>
        <h2 className="nd-heading-card">{heading}</h2>
        <p className="text-xs leading-relaxed text-[#F5F1E8]/65">
          Submit your preferred stay dates to prepare a reservation enquiry for{" "}
          <span className="text-[#E3C477]">{selectedCategory.name}</span>. Our
          team confirms room availability and pricing directly.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nd-checkin"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Check-in Date
            </label>
            <input
              id="nd-checkin"
              name="checkIn"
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
              htmlFor="nd-checkout"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Check-out Date
            </label>
            <input
              id="nd-checkout"
              name="checkOut"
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nd-room-category"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Selected Room Category
            </label>
            <select
              id="nd-room-category"
              name="roomCategory"
              value={selectedSlug}
              disabled={!allowCategorySelection}
              onChange={(e) => {
                setSelectedSlug(e.target.value as RoomCategorySlug);
                setValidationError(null);
              }}
              className="nd-input"
            >
              {ROOM_CATEGORIES.map((category) => (
                <option
                  key={category.slug}
                  value={category.slug}
                  className="bg-[#121212] text-[#F5F1E8]"
                >
                  {category.name} ({category.quantity}{" "}
                  {category.quantity === 1 ? "Room" : "Rooms"})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="nd-guests"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Number of Guests
            </label>
            <input
              id="nd-guests"
              name="guests"
              type="number"
              min={1}
              max={12}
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nd-customer-name"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Customer Name
            </label>
            <input
              id="nd-customer-name"
              name="customerName"
              type="text"
              placeholder="Your full name"
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                setValidationError(null);
              }}
              className="nd-input"
              required
            />
          </div>

          <div>
            <label
              htmlFor="nd-customer-phone"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Contact Number
            </label>
            <input
              id="nd-customer-phone"
              name="customerPhone"
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={customerPhone}
              onChange={(e) => {
                setCustomerPhone(e.target.value);
                setValidationError(null);
              }}
              className="nd-input"
              required
            />
          </div>
        </div>

        {validationError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-400/35 bg-red-950/30 p-3.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </div>
        ) : null}

        {validatedPreview ? (
          <div className="space-y-2 border border-[#C69A43]/35 bg-[#080808] p-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#E3C477]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enquiry Summary Prepared</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F5F1E8]/80">
              {validatedPreview}
            </pre>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="nd-btn nd-btn-primary w-full sm:w-auto"
          >
            {isWhatsAppConfigured ? (
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            ) : null}
            <span>
              {isWhatsAppConfigured
                ? "Send WhatsApp Enquiry"
                : "Submit Booking Enquiry"}
            </span>
          </button>

          <CallButton hideWhenUnconfigured className="w-full sm:w-auto" />
        </div>
      </form>
    </div>
  );
}
