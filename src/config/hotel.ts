import {
  ROOM_CATEGORIES,
  getRoomCategoryBySlug,
  type RoomCategoryData,
  type RoomCategorySlug,
} from "./rooms";

export type { RoomCategoryData, RoomCategorySlug };
export { ROOM_CATEGORIES, getRoomCategoryBySlug };

export interface PropertyHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface GalleryCategoryConfig {
  id: string;
  label: string;
  assetDirectory: string;
  fallbackImage: string | null;
  alt: string;
}

export interface MenuDishItem {
  id: string;
  name: string;
  description?: string;
  priceInr?: number | null;
  image?: string | null;
}

export interface MenuCategory {
  id: string;
  name: string;
  dishes: MenuDishItem[];
}

export interface ConferenceArrangementConfig {
  id: string;
  name: string;
  capacityNote: string | null;
  confirmed: boolean;
}

export interface ConferenceFacilityConfig {
  id: string;
  name: string;
  confirmed: boolean;
}

export const HOTEL_CONFIG = {
  brand: {
    shortName: "ND SUITES",
    fullName: "ND Suites by Sagar",
    tagline: "Stay. Dine. Connect.",
    city: "Nagpur",
    state: "Maharashtra",
    country: "India",
  },
  domain: {
    /** Configurable reference domain; ownership & deployment pending final verification */
    url: "https://www.ndsuites.com",
    host: "www.ndsuites.com",
    verified: false,
  },
  address: {
    /** Editable until confirmed by the hotel owner */
    confirmedByOwner: false,
    mapsVerified: false,
    googleMapsUrl: null as string | null,
    googleMapsEmbedUrl: null as string | null,
    line1: "Plot Number 2A/2B, Shraddhanand Peth",
    line2: "South Ambazari Road, Opposite Anna Idili",
    cityPostal: "Nagpur – 440022",
    regionCountry: "Maharashtra, India",
  },
  contact: {
    /** Intentionally null until provided by the hotel owner */
    receptionPhone: null as string | null,
    whatsappNumber: null as string | null,
    email: null as string | null,
    receptionTimings: null as string | null,
    /** Configurable endpoint for Contact Form POST delivery; null when not configured */
    contactFormEndpoint: null as string | null,
  },
  bookingPolicies: {
    /** Intentionally null until confirmed by the hotel owner */
    checkInTime: null as string | null,
    checkOutTime: null as string | null,
    childrenPolicy: null as string | null,
    extraBedPolicy: null as string | null,
    cancellationPolicy: null as string | null,
    paymentInformation: null as string | null,
  },
  social: {
    /** Intentionally null until supplied by the hotel owner */
    instagram: null as string | null,
    facebook: null as string | null,
  },
  about: {
    /** Intentionally null until provided and verified by the hotel owner */
    establishmentYear: null as string | null,
    hotelBackground: null as string | null,
    brandStory: null as string | null,
    managementIntroduction: null as string | null,
    philosophy: [
      {
        id: "hospitality",
        title: "Welcoming Hospitality",
        description:
          "Thoughtful spaces designed for comfortable stays, unhurried dining, and focused gatherings in Nagpur.",
      },
      {
        id: "clarity",
        title: "Dedicated Accommodation",
        description:
          "Thirty guest rooms organized across four distinct categories to suit both individual and executive travel.",
      },
      {
        id: "gathering",
        title: "Dining & Gatherings Under One Roof",
        description:
          "Combining an on-property fine dining restaurant with a 50-person conference hall.",
      },
    ],
  },
  inventory: {
    totalRooms: 30,
    totalCategories: ROOM_CATEGORIES.length,
    categories: ROOM_CATEGORIES,
  },
  facilities: {
    restaurant: {
      name: "Fine Dining Restaurant",
      count: 1,
      anchorHref: "/dining",
      assetDirectory: "/images/hotel/restaurant",
      summary:
        "An on-property fine dining restaurant designed for unhurried meals and warm hospitality at ND Suites by Sagar in Nagpur.",
      timings: null as string | null,
      seatingCapacity: null as string | null,
      /** Menu remains hidden from public display until owner supplies verified dishes & prices */
      menuCategories: [] as MenuCategory[],
    },
    conferenceHall: {
      name: "Conference Hall",
      count: 1,
      capacityPersons: 50,
      anchorHref: "/meetings-events",
      assetDirectory: "/images/hotel/conference",
      summary:
        "A dedicated conference hall at ND Suites by Sagar supporting meetings, seminars, and business gatherings in Nagpur.",
      arrangements: [
        { id: "boardroom", name: "Boardroom Setup", capacityNote: null, confirmed: false },
        { id: "theatre", name: "Theatre Setup", capacityNote: null, confirmed: false },
        { id: "classroom", name: "Classroom Setup", capacityNote: null, confirmed: false },
        { id: "u-shaped", name: "U-Shaped Setup", capacityNote: null, confirmed: false },
        { id: "custom", name: "Custom Arrangements", capacityNote: null, confirmed: false },
      ] satisfies ConferenceArrangementConfig[],
      facilitiesList: [
        { id: "projector", name: "Projector", confirmed: false },
        { id: "display", name: "Display Screen", confirmed: false },
        { id: "microphone", name: "Microphone", confirmed: false },
        { id: "audio", name: "Audio System", confirmed: false },
        { id: "wifi", name: "Wi-Fi", confirmed: false },
        { id: "catering", name: "Catering", confirmed: false },
      ] satisfies ConferenceFacilityConfig[],
    },
  },
  highlights: [
    {
      id: "rooms-count",
      label: "Accommodation",
      value: "30 Guest Rooms",
      detail: "Thoughtfully apportioned rooms across the property.",
    },
    {
      id: "categories-count",
      label: "Room Collection",
      value: `${ROOM_CATEGORIES.length} Room Categories`,
      detail: "Suite, Business Twin, Oak, and Maple Rooms.",
    },
    {
      id: "dining-venue",
      label: "Culinary Venue",
      value: "Fine Dining Restaurant",
      detail: "Dedicated on-property dining experience.",
    },
    {
      id: "conference-venue",
      label: "Gatherings",
      value: "50-Person Capacity",
      detail: "Dedicated Conference Hall on property.",
    },
  ] satisfies PropertyHighlight[],
  galleryCategories: [
    {
      id: "exterior",
      label: "Exterior",
      assetDirectory: "/images/hotel/exterior",
      fallbackImage: "/images/posters/hero-desktop-poster.webp",
      alt: "ND Suites by Sagar exterior facade",
    },
    {
      id: "lobby",
      label: "Lobby",
      assetDirectory: "/images/hotel/lobby",
      fallbackImage: null,
      alt: "ND Suites by Sagar hotel lobby",
    },
    {
      id: "rooms",
      label: "Rooms",
      assetDirectory: "/images/hotel/rooms",
      fallbackImage: "/images/hotel/rooms/suites/suite-01.webp",
      alt: "ND Suites by Sagar guest rooms",
    },
    {
      id: "restaurant",
      label: "Restaurant",
      assetDirectory: "/images/hotel/restaurant",
      fallbackImage: null,
      alt: "ND Suites by Sagar fine dining restaurant",
    },
    {
      id: "conference",
      label: "Conference Hall",
      assetDirectory: "/images/hotel/conference",
      fallbackImage: null,
      alt: "ND Suites by Sagar 50-person conference hall",
    },
  ] satisfies GalleryCategoryConfig[],
  fullGalleryCategories: [
    { id: "all", label: "All", assetDirectory: null },
    { id: "exterior", label: "Exterior", assetDirectory: "/images/hotel/exterior" },
    { id: "reception", label: "Reception", assetDirectory: "/images/hotel/reception" },
    { id: "lobby", label: "Lobby", assetDirectory: "/images/hotel/lobby" },
    { id: "suite-rooms", label: "Suite Rooms", assetDirectory: "/images/hotel/rooms/suites" },
    { id: "business-twin-rooms", label: "Business Twin Rooms", assetDirectory: "/images/hotel/rooms/business-twin" },
    { id: "oak-rooms", label: "Oak Rooms", assetDirectory: "/images/hotel/rooms/oak" },
    { id: "maple-rooms", label: "Maple Rooms", assetDirectory: "/images/hotel/rooms/maple" },
    { id: "restaurant", label: "Restaurant", assetDirectory: "/images/hotel/restaurant" },
    { id: "conference", label: "Conference Hall", assetDirectory: "/images/hotel/conference" },
  ] as const,
  hero: {
    eyebrow: "WELCOME TO ND SUITES, NAGPUR",
    headline: "Where Every Stay Becomes an Experience.",
    description:
      "Discover thoughtfully designed rooms, fine dining and welcoming spaces for meaningful moments in Nagpur.",
    primaryCta: {
      label: "BOOK YOUR STAY",
      href: "/book-now",
    },
    secondaryCta: {
      label: "EXPLORE ROOMS",
      href: "/rooms",
    },
  },
  media: {
    logoPath: "/images/brand/nd-suites-logo.png",
    heroDesktopVideo: "/videos/nd-suites-hero-desktop.mp4",
    heroMobileVideo: "/videos/nd-suites-hero-mobile.mp4",
    heroDesktopPoster: "/images/posters/hero-desktop-poster.webp",
    heroMobilePoster: "/images/posters/hero-mobile-poster.webp",
  },
  /** Set true only after owner approves policy pages */
  policiesPublished: false,
  policyRoutes: [
    {
      id: "privacy",
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      id: "terms",
      label: "Terms & Conditions",
      href: "/terms-and-conditions",
    },
    {
      id: "cancellation",
      label: "Cancellation Policy",
      href: "/cancellation-policy",
    },
  ] as const,
} as const;
