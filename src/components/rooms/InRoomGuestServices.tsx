import {
  AlarmClock,
  BellRing,
  Coffee,
  Compass,
  ShieldPlus,
  Shirt,
  Sparkles,
  UserCheck,
  Utensils,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import {
  IN_ROOM_GUEST_SERVICES,
  type GuestServiceIconKey,
} from "@/config/guestServices";
import { Container } from "@/components/common/Container";

const SERVICE_ICONS: Record<GuestServiceIconKey, LucideIcon> = {
  "front-desk": BellRing,
  "assistant-manager": UserCheck,
  emergency: ShieldPlus,
  "travel-desk": Compass,
  housekeeping: Sparkles,
  laundry: Shirt,
  "room-service": Utensils,
  restaurant: UtensilsCrossed,
  "coffee-shop": Coffee,
  "wake-up-call": AlarmClock,
};

export function InRoomGuestServices() {
  const allServices = IN_ROOM_GUEST_SERVICES.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      groupTitle: group.title,
    }))
  );

  return (
    <section
      aria-labelledby="guest-services-heading"
      className="border-t border-[#F5F1E8]/10 bg-[#151412] py-14 md:py-16"
    >
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="nd-eyebrow">IN-ROOM SERVICE DIRECTORY</p>
            <h2
              id="guest-services-heading"
              className="font-serif text-2xl font-medium text-[#FFFFFF] sm:text-3xl"
            >
              Guest Assistance &amp; Services
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#F1EDE4]/65">
            In-room directory services available across your stay at ND Suites by
            Sagar. Internal extensions are provided at reception on arrival.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {allServices.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <li
                key={service.id}
                className="flex items-center gap-3 rounded-[3px] border border-[#F1EDE4]/10 bg-[#0F0E0D] px-4 py-3.5"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#C69A43]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F1EDE4]">
                    {service.name}
                  </p>
                  <p className="truncate text-[10px] uppercase tracking-[0.14em] text-[#F1EDE4]/50">
                    {service.groupTitle}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
