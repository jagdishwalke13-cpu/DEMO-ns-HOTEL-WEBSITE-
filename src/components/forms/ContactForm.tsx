"use client";

import { useState } from "react";
import { AlertCircle, Info, MessageCircle, Send } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import {
  buildContactInquiryMessage,
  buildWhatsAppUrlFromMessage,
  normalizeWhatsAppDigits,
} from "@/lib/whatsapp";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState<{
    type: "configuration-required" | "sent" | "error";
    text: string;
    preview?: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasEndpoint = Boolean(HOTEL_CONFIG.contact.contactFormEndpoint);
  const hasWhatsAppFallback = Boolean(
    normalizeWhatsAppDigits(HOTEL_CONFIG.contact.whatsappNumber)
  );
  const isDeliveryConfigured = hasEndpoint || hasWhatsAppFallback;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDeliveryStatus(null);

    if (!name.trim()) {
      setValidationError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Please enter a valid email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setValidationError("Please enter a valid phone number.");
      return;
    }
    if (!subject.trim()) {
      setValidationError("Please enter a subject.");
      return;
    }
    if (message.trim().length < 5) {
      setValidationError("Please enter your message.");
      return;
    }

    setValidationError(null);
    const formatted = buildContactInquiryMessage({
      name,
      email,
      phone,
      subject,
      message,
    });

    if (hasEndpoint && HOTEL_CONFIG.contact.contactFormEndpoint) {
      try {
        setIsSubmitting(true);
        const response = await fetch(HOTEL_CONFIG.contact.contactFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, phone, subject, message }),
        });
        if (!response.ok) {
          throw new Error("Contact endpoint returned an error.");
        }
        setDeliveryStatus({
          type: "sent",
          text: "Your message has been submitted to the configured hotel contact endpoint.",
        });
      } catch {
        setDeliveryStatus({
          type: "error",
          text: "Unable to deliver your message right now. Please try again later.",
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (hasWhatsAppFallback) {
      const waUrl = buildWhatsAppUrlFromMessage(
        HOTEL_CONFIG.contact.whatsappNumber,
        formatted
      );
      if (waUrl) {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
      return;
    }

    // Never show a fake success message when no backend or WhatsApp destination is configured
    setDeliveryStatus({
      type: "configuration-required",
      text: "Message not delivered: online message delivery is not yet active for reception. Your enquiry details were validated below without being transmitted.",
      preview: formatted,
    });
  };

  return (
    <div
      id="contact-form"
      className="nd-card border-[#C69A43]/25 bg-[#121212] p-6 sm:p-9"
    >
      <div className="space-y-2 border-b border-[#F5F1E8]/10 pb-6">
        <p className="nd-eyebrow">SEND A MESSAGE</p>
        <h2 className="nd-heading-card">General Contact Form</h2>
        <p className="text-xs leading-relaxed text-[#F5F1E8]/65">
          Use this form for general questions regarding {HOTEL_CONFIG.brand.fullName}.
        </p>
      </div>

      {!isDeliveryConfigured ? (
        <div className="mt-6 flex items-start gap-3 border border-[#C69A43]/30 bg-[#080808] p-4 text-xs leading-relaxed text-[#F5F1E8]/75">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C69A43]"
            aria-hidden="true"
          />
          <span>
            Direct online delivery is currently unavailable while reception
            communication channels are being finalized.
          </span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setValidationError(null);
              }}
              placeholder="Your name"
              className="nd-input"
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setValidationError(null);
              }}
              placeholder="name@example.com"
              className="nd-input"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Phone
            </label>
            <input
              id="contact-phone"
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
              htmlFor="contact-subject"
              className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setValidationError(null);
              }}
              placeholder="Topic of enquiry"
              className="nd-input"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setValidationError(null);
            }}
            placeholder="How can our team assist you?"
            className="nd-input min-h-[112px] resize-y"
            required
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

        {deliveryStatus ? (
          <div
            role="status"
            data-contact-status={deliveryStatus.type}
            className="space-y-2 border border-[#C69A43]/35 bg-[#080808] p-4 text-xs text-[#F5F1E8]/85"
          >
            <p className="font-medium text-[#E3C477]">{deliveryStatus.text}</p>
            {deliveryStatus.preview ? (
              <pre className="whitespace-pre-wrap font-sans text-xs text-[#F5F1E8]/70">
                {deliveryStatus.preview}
              </pre>
            ) : null}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="nd-btn nd-btn-primary w-full sm:w-auto"
        >
          {hasWhatsAppFallback && !hasEndpoint ? (
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {hasEndpoint
              ? isSubmitting
                ? "Sending..."
                : "Submit Message"
              : hasWhatsAppFallback
                ? "Send via WhatsApp"
                : "Validate Contact Form"}
          </span>
        </button>
      </form>
    </div>
  );
}
