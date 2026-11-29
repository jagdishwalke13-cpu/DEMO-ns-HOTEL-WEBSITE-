"use client";

import { useMemo, useState } from "react";
import { AlertCircle, BedDouble, CheckCircle2, Lock, MessageCircle } from "lucide-react";
import { HOTEL_CONFIG, type RoomCategoryData } from "@/config/hotel";
import { useTodayIso } from "@/lib/useTodayIso";
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppInquiryUrl,
} from "@/lib/whatsapp";
import { CallButton } from "@/components/common/CallButton";

interface RoomBookingPanelProps {
  room: RoomCategoryData;
}

export function RoomBookingPanel({ room }: RoomBookingPanelProps) {
  const todayIso = useTodayIso();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomsCount, setRoomsCount] = useState("1");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const inquiryPayload = useMemo(
    () => ({
      roomCategory: room.name,
      checkIn,
      checkOut,
      guests,
      roomsCount,
      customerName,
      customerPhone,
      specialRequirements,
    }),
    [
      room.name,
      checkIn,
      checkOut,
      guests,
      roomsCount,
      customerName,
      customerPhone,
      specialRequirements,
    ]
  );

  const whatsappUrl = buildWhatsAppInquiryUrl(
    HOTEL_CONFIG.contact.whatsappNumber,
    inquiryPayload
  );
  const hasWhatsApp = Boolean(whatsappUrl);

  const validateForm = (): string | null => {
    if (!checkIn || (todayIso && checkIn < todayIso)) {
      return "Please select today or a future check-in date.";
    }
    if (!checkOut || checkOut <= checkIn) {
      return "Check-out date must be later than check-in date.";
    }
    const guestNum = Number(guests);
    if (!Number.isFinite(guestNum) || guestNum < 1) {
      return "Please enter at least 1 guest.";
    }
    const roomNum = Number(roomsCount);
    if (!Number.isFinite(roomNum) || roomNum < 1 || roomNum > room.quantity) {
      return `Please enter between 1 and ${room.quantity} rooms for ${room.name}.`;
    }
    if (!customerName.trim()) {
      return "Please enter your full name.";
    }
    if (customerPhone.replace(/\D/g, "").length < 7) {
      return "Please enter a valid contact number.";
    }
    return null;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const error = validateForm();
    if (error) {
      setValidationError(error);
      setSubmittedSummary(null);
      return;
    }

    setValidationError(null);
    const message = buildWhatsAppInquiryMessage(inquiryPayload);
    setSubmittedSummary(message);

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      id="booking-panel"
      className="grid grid-cols-1 gap-8 rounded-[3px] border border-[#C69A43]/25 bg-[#0D0C0B] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Left: Reservation Intro & Locked Room Category */}
      <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
        <div className="space-y-4">
          <p className="nd-eyebrow">RESERVATIONS</p>
          <h2 className="font-serif text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
            Request {room.name}
          </h2>
          <div className="nd-divider-gold" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-[#F1EDE4]/75">
            Share your dates and stay requirements to submit a reservation
            enquiry. Our reservations team checks live availability and replies
            directly with confirmation and applicable rates.
          </p>
        </div>

        <div className="space-y-4 border-t border-[#F1EDE4]/10 pt-6">
          <div className="flex items-start gap-3 rounded-[3px] border border-[#C69A43]/30 bg-[#151412] p-4">
            <BedDouble
              className="mt-0.5 h-5 w-5 shrink-0 text-[#C69A43]"
              aria-hidden="true"
            />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C69A43]">
                Selected Category
              </p>
              <p className="mt-1 font-serif text-xl text-[#FFFFFF]">
                {room.name}
              </p>
              <p className="mt-0.5 text-xs text-[#F1EDE4]/65">
                {room.quantity} {room.quantity === 1 ? "room" : "rooms"} on
                property
                {room.bedConfiguration ? ` • ${room.bedConfiguration}` : ""}
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#F1EDE4]/55">
            Enquiries are not automatically confirmed until reviewed and
            confirmed by ND Suites by Sagar.
          </p>

          <CallButton hideWhenUnconfigured className="w-full" />
        </div>
      </div>

      {/* Right: Booking Form Fields */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 lg:col-span-7"
      >
        <div>
          <label
            htmlFor="room-booking-category"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
          >
            Room Category
          </label>
          <div className="relative">
            <input
              id="room-booking-category"
              name="roomCategory"
              type="text"
              readOnly
              value={room.name}
              data-locked-category={room.slug}
              className="nd-input border-[#C69A43]/30 bg-[#151412] pr-10 font-medium text-[#E3C477]"
            />
            <Lock
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#C69A43]/70"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nd-checkin"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
            >
              Check-in *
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
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
            >
              Check-out *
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
              htmlFor="nd-guests"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
            >
              Guests *
            </label>
            <input
              id="nd-guests"
              name="guests"
              type="number"
              min={1}
              max={20}
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value);
                setValidationError(null);
              }}
              className="nd-input"
              required
            />
          </div>

          <div>
            <label
              htmlFor="nd-rooms-count"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
            >
              Number of Rooms (Max {room.quantity})
            </label>
            <input
              id="nd-rooms-count"
              name="roomsCount"
              type="number"
              min={1}
              max={room.quantity}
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nd-customer-name"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
            >
              Customer Name *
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
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
            >
              Contact Number *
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

        <div>
          <label
            htmlFor="nd-special-requirements"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F1EDE4]/80"
          >
            Special Requirements (Optional)
          </label>
          <textarea
            id="nd-special-requirements"
            name="specialRequirements"
            rows={3}
            placeholder="Arrival notes or stay preferences"
            value={specialRequirements}
            onChange={(e) => setSpecialRequirements(e.target.value)}
            className="nd-input min-h-[84px] resize-y"
          />
        </div>

        {validationError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-400/35 bg-red-950/30 p-3.5 text-xs text-red-200"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{validationError}</span>
          </div>
        ) : null}

        {submittedSummary ? (
          <div
            role="status"
            className="space-y-2 border border-[#C69A43]/35 bg-[#151412] p-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#E3C477]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enquiry Details Prepared</span>
            </div>
            <p className="text-xs leading-relaxed text-[#F1EDE4]/70">
              Availability and pricing for {room.name} are confirmed directly by
              ND Suites by Sagar.
            </p>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F1EDE4]/85">
              {submittedSummary}
            </pre>
          </div>
        ) : null}

        <button
          type="submit"
          className="nd-btn nd-btn-primary w-full sm:w-auto"
        >
          {hasWhatsApp ? (
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          ) : null}
          <span>
            {hasWhatsApp ? "Enquire via WhatsApp" : "Submit Booking Enquiry"}
          </span>
        </button>
      </form>
    </div>
  );
}
