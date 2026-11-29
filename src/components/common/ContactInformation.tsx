import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getTelHref } from "@/lib/utilities";
import { normalizeWhatsAppDigits } from "@/lib/whatsapp";

export function ContactInformation() {
  const { address, contact } = HOTEL_CONFIG;
  const telHref = getTelHref(contact.receptionPhone);
  const waDigits = normalizeWhatsAppDigits(contact.whatsappNumber);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Address Block */}
      <div className="nd-card p-6 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>Property Address</span>
        </div>
        <address className="mt-4 text-sm leading-relaxed text-[#F5F1E8]/90 not-italic">
          {address.line1}
          <br />
          {address.line2}
          <br />
          {address.cityPostal}
          <br />
          {address.regionCountry}
        </address>
        {!address.confirmedByOwner ? (
          <p className="mt-4 flex items-start gap-2 text-xs text-[#F5F1E8]/55">
            <ShieldAlert
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69A43]"
              aria-hidden="true"
            />
            <span>Address pending final confirmation by the hotel owner.</span>
          </p>
        ) : null}
      </div>

      {/* Reception Phone & WhatsApp */}
      <div className="nd-card space-y-5 p-6 sm:p-7">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Reception Telephone</span>
          </div>
          {telHref && contact.receptionPhone ? (
            <a
              href={telHref}
              className="mt-2 inline-block text-base font-medium text-[#FFFFFF] hover:text-[#E3C477]"
            >
              {contact.receptionPhone}
            </a>
          ) : (
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#F5F1E8]/55">
              Pending owner confirmation
            </p>
          )}
        </div>

        <div className="border-t border-[#F5F1E8]/10 pt-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Reservations</span>
          </div>
          {waDigits && contact.whatsappNumber ? (
            <a
              href={`https://wa.me/${waDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-base font-medium text-[#FFFFFF] hover:text-[#E3C477]"
            >
              {contact.whatsappNumber}
            </a>
          ) : (
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#F5F1E8]/55">
              Pending owner confirmation
            </p>
          )}
        </div>
      </div>

      {/* Email & Reception Timings */}
      <div className="nd-card space-y-5 p-6 sm:p-7 md:col-span-2 lg:col-span-1">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Official Email</span>
          </div>
          {contact.email ? (
            <a
              href={`mailto:${contact.email}`}
              className="mt-2 inline-block text-base font-medium text-[#FFFFFF] hover:text-[#E3C477]"
            >
              {contact.email}
            </a>
          ) : (
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#F5F1E8]/55">
              Pending owner confirmation
            </p>
          )}
        </div>

        <div className="border-t border-[#F5F1E8]/10 pt-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C69A43]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>Reception Timings</span>
          </div>
          <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#F5F1E8]/55">
            {contact.receptionTimings ?? "Pending owner confirmation"}
          </p>
        </div>
      </div>
    </div>
  );
}
