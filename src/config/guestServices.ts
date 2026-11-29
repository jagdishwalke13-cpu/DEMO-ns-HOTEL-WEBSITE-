export type GuestServiceIconKey =
  | "front-desk"
  | "assistant-manager"
  | "emergency"
  | "travel-desk"
  | "housekeeping"
  | "laundry"
  | "room-service"
  | "restaurant"
  | "coffee-shop"
  | "wake-up-call";

export interface GuestServiceItem {
  id: string;
  /** Exact service terminology from client in-room directory PDF (ND SUITES _ 2.pdf) */
  name: string;
  icon: GuestServiceIconKey;
  /** Keep null unless verified copy/hours are confirmed by hotel owner */
  verifiedNote: string | null;
  /** Keep null until internal extension/contact number is confirmed */
  extension: string | null;
}

export interface GuestServiceGroup {
  id: string;
  title: string;
  items: GuestServiceItem[];
}

export const IN_ROOM_GUEST_SERVICES: GuestServiceGroup[] = [
  {
    id: "guest-assistance",
    title: "Guest Assistance",
    items: [
      {
        id: "front-desk",
        name: "Front Desk",
        icon: "front-desk",
        verifiedNote: null,
        extension: null,
      },
      {
        id: "assistant-manager",
        name: "Assistant Manager",
        icon: "assistant-manager",
        verifiedNote: null,
        extension: null,
      },
      {
        id: "emergency",
        name: "Emergency",
        icon: "emergency",
        verifiedNote: null,
        extension: null,
      },
      {
        id: "travel-desk",
        name: "Travel Desk",
        icon: "travel-desk",
        verifiedNote: null,
        extension: null,
      },
    ],
  },
  {
    id: "room-services",
    title: "Room Services",
    items: [
      {
        id: "housekeeping",
        name: "Housekeeping",
        icon: "housekeeping",
        verifiedNote: null,
        extension: null,
      },
      {
        id: "laundry",
        name: "Laundry",
        icon: "laundry",
        verifiedNote: null,
        extension: null,
      },
      {
        id: "room-service",
        name: "Room Service",
        icon: "room-service",
        verifiedNote: null,
        extension: null,
      },
    ],
  },
  {
    id: "dining",
    title: "Dining",
    items: [
      {
        id: "restaurant",
        name: "Restaurant",
        icon: "restaurant",
        verifiedNote: null,
        extension: null,
      },
      {
        id: "coffee-shop",
        name: "Coffee Shop",
        icon: "coffee-shop",
        verifiedNote: null,
        extension: null,
      },
    ],
  },
  {
    id: "additional-assistance",
    title: "Additional Assistance",
    items: [
      {
        id: "wake-up-call",
        name: "Wake-up Call",
        icon: "wake-up-call",
        verifiedNote: null,
        extension: null,
      },
    ],
  },
];
