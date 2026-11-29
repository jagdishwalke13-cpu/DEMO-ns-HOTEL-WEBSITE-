import { ROOM_CATEGORIES, type RoomCategorySlug } from "./rooms";

export interface NavChildItem {
  id: string;
  label: string;
  href: "/rooms" | `/rooms/${RoomCategorySlug}`;
  meta?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  plannedRoute: string;
  implemented: boolean;
  children?: NavChildItem[];
}

export const ROOM_DROPDOWN_ITEMS: NavChildItem[] = [
  {
    id: "rooms-overview",
    label: "All Rooms & Suites",
    href: "/rooms",
    meta: "30 Rooms",
  },
  ...ROOM_CATEGORIES.map((room) => ({
    id: room.slug,
    label: room.name,
    href: room.route,
    meta: `${room.quantity} ${room.quantity === 1 ? "Room" : "Rooms"}`,
  })),
];

export const PRIMARY_NAVIGATION: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    plannedRoute: "/",
    implemented: true,
  },
  {
    id: "rooms",
    label: "Rooms & Suites",
    href: "/rooms",
    plannedRoute: "/rooms",
    implemented: true,
    children: ROOM_DROPDOWN_ITEMS,
  },
  {
    id: "dining",
    label: "Dining",
    href: "/dining",
    plannedRoute: "/dining",
    implemented: true,
  },
  {
    id: "events",
    label: "Meetings & Events",
    href: "/meetings-events",
    plannedRoute: "/meetings-events",
    implemented: true,
  },
  {
    id: "gallery",
    label: "Gallery",
    href: "/gallery",
    plannedRoute: "/gallery",
    implemented: true,
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    plannedRoute: "/about",
    implemented: true,
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    plannedRoute: "/contact",
    implemented: true,
  },
];

export const BOOK_NOW_ACTION = {
  label: "Book Now",
  href: "/book-now",
  plannedRoute: "/book-now",
} as const;

export interface PlannedRouteEntry {
  route: string;
  title: string;
  status: "Active" | "Draft Template (Pending Owner Approval)";
  notes: string;
}

export const PLANNED_ROUTE_MAP: PlannedRouteEntry[] = [
  {
    route: "/",
    title: "Homepage",
    status: "Active",
    notes: "Complete 11-section boutique homepage with responsive dual-video hero.",
  },
  {
    route: "/rooms",
    title: "Rooms & Suites Overview",
    status: "Active",
    notes: "Category overview page linking to all four room category pages.",
  },
  {
    route: "/rooms/suite-rooms",
    title: "Suite Rooms (4 Rooms)",
    status: "Active",
    notes: "Dedicated category page using RoomCategoryDetailTemplate.",
  },
  {
    route: "/rooms/business-twin-rooms",
    title: "Business Twin Rooms (3 Rooms)",
    status: "Active",
    notes: "Dedicated category page using RoomCategoryDetailTemplate.",
  },
  {
    route: "/rooms/oak-rooms",
    title: "Oak Rooms (10 Rooms)",
    status: "Active",
    notes: "Dedicated category page using RoomCategoryDetailTemplate.",
  },
  {
    route: "/rooms/maple-rooms",
    title: "Maple Rooms (13 Rooms)",
    status: "Active",
    notes: "Dedicated category page using RoomCategoryDetailTemplate.",
  },
  {
    route: "/dining",
    title: "Fine Dining Restaurant",
    status: "Active",
    notes: "Dedicated dining overview, editable hidden menu template, and dining inquiry form.",
  },
  {
    route: "/meetings-events",
    title: "Meetings & Events",
    status: "Active",
    notes: "50-person conference hall overview, configurable layouts/facilities, and event inquiry form.",
  },
  {
    route: "/gallery",
    title: "Property Gallery",
    status: "Active",
    notes: "Category-filtered photo & approved video gallery with lightbox and touch swipe.",
  },
  {
    route: "/about",
    title: "About ND Suites",
    status: "Active",
    notes: "Editorial overview, verified property experience, and configurable story fields.",
  },
  {
    route: "/contact",
    title: "Contact & Directions",
    status: "Active",
    notes: "Verified address, pending-verification map gate, and validated contact inquiry form.",
  },
  {
    route: "/book-now",
    title: "Booking Inquiry",
    status: "Active",
    notes: "Full reservation request form integrated with WhatsApp booking inquiry utility.",
  },
  {
    route: "/privacy-policy",
    title: "Privacy Policy",
    status: "Draft Template (Pending Owner Approval)",
    notes: "Editable draft awaiting owner legal review before adoption.",
  },
  {
    route: "/terms-and-conditions",
    title: "Terms & Conditions",
    status: "Draft Template (Pending Owner Approval)",
    notes: "Editable draft awaiting owner legal review before adoption.",
  },
  {
    route: "/cancellation-policy",
    title: "Cancellation Policy",
    status: "Draft Template (Pending Owner Approval)",
    notes: "Editable draft awaiting owner legal review before adoption.",
  },
];
