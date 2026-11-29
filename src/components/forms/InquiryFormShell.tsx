"use client";

import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { buildWhatsAppUrlFromMessage } from "@/lib/whatsapp";
import { CallButton } from "@/components/common/CallButton";

interface InquiryFormShellProps {
  id?: string;
  eyebrow: string;
  heading: string;
  intro: string;
  children: ReactNode;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  validationError: string | null;
  validatedPreview: string | null;
  previewTitle?: string;
  submitLabel?: string;
  disclaimer: string;
  showCallButton?: boolean;
}

export function InquiryFormShell({
  id,
  eyebrow,
  heading,
  intro,
  children,
  onSubmit,
  validationError,
  validatedPreview,
  previewTitle = "Enquiry Details Prepared",
  submitLabel = "Send WhatsApp Enquiry",
  disclaimer,
  showCallButton = true,
}: InquiryFormShellProps) {
  const isWhatsAppConfigured = Boolean(
    buildWhatsAppUrlFromMessage(HOTEL_CONFIG.contact.whatsappNumber, "test")
  );

  return (
    <div
      id={id}
      className="nd-card border-[#C69A43]/25 bg-[#121212] p-6 sm:p-9"
    >
      <div className="space-y-2 border-b border-[#F5F1E8]/10 pb-6">
        <p className="nd-eyebrow">{eyebrow}</p>
        <h2 className="nd-heading-card">{heading}</h2>
        <p className="text-xs leading-relaxed text-[#F5F1E8]/65">{intro}</p>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
        {children}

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

        {validatedPreview ? (
          <div className="space-y-2 border border-[#C69A43]/35 bg-[#080808] p-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#E3C477]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{previewTitle}</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F5F1E8]/80">
              {validatedPreview}
            </pre>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="submit"
            className="nd-btn nd-btn-primary w-full sm:w-auto"
          >
            {isWhatsAppConfigured ? (
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            ) : null}
            <span>
              {isWhatsAppConfigured ? submitLabel : "Submit Enquiry"}
            </span>
          </button>

          {showCallButton ? (
            <CallButton hideWhenUnconfigured className="w-full sm:w-auto" />
          ) : null}
        </div>

        <p className="text-xs leading-relaxed text-[#F5F1E8]/55">
          {disclaimer}
        </p>
      </form>
    </div>
  );
}
