export type RoomCategorySlug =
  | "suite-rooms"
  | "business-twin-rooms"
  | "oak-rooms"
  | "maple-rooms";

export type RoomGalleryCategoryLabel =
  | "Full Room View"
  | "Bedroom"
  | "Bed Details"
  | "Seating Area"
  | "Bathroom"
  | "Interior Details";

export interface RoomGalleryPhoto {
  src: string;
  alt: string;
  category: RoomGalleryCategoryLabel;
}

export interface RoomAmenityGroups {
  bedroomComfort: string[];
  bathroomFacilities: string[];
  technology: string[];
  inRoomFacilities: string[];
  additionalServices: string[];
}

export interface RoomSpecifications {
  roomArea: string | null;
  bedType: string | null;
  maxOccupancy: string | null;
  smokingPolicy: string | null;
  floorInformation: string | null;
  viewInformation: string | null;
}

export interface RoomCategoryOverview {
  categoryIntroduction: string;
  detailedDescription: string | null;
  interiorDesignInfo: string | null;
  roomLayoutInfo: string | null;
  comfortDetails: string | null;
}

export interface RoomCategoryData {
  id: "suites" | "business-twin" | "oak" | "maple";
  name: string;
  slug: RoomCategorySlug;
  route: `/rooms/${RoomCategorySlug}`;
  quantity: number;
  shortDescription: string;
  fullDescription: string | null;
  overview: RoomCategoryOverview;
  coverImage: string | null;
  gallery: RoomGalleryPhoto[];
  galleryCategoryTags: RoomGalleryCategoryLabel[];
  bedConfiguration: string | null;
  roomSize: string | null;
  occupancy: string | null;
  specifications: RoomSpecifications;
  amenityGroups: RoomAmenityGroups;
  amenities: string[];
  price: number | null;
  seoTitle: string;
  seoDescription: string;
  assetDirectory: string;
}

const EMPTY_AMENITY_GROUPS: RoomAmenityGroups = {
  bedroomComfort: [],
  bathroomFacilities: [],
  technology: [],
  inRoomFacilities: [],
  additionalServices: [],
};

export const ROOM_CATEGORIES: RoomCategoryData[] = [
  {
    id: "suites",
    name: "Suite Rooms",
    slug: "suite-rooms",
    route: "/rooms/suite-rooms",
    quantity: 4,
    shortDescription:
      "Four Suite Rooms at ND Suites by Sagar on South Ambazari Road, Nagpur.",
    fullDescription: null,
    overview: {
      categoryIntroduction:
        "ND Suites by Sagar includes four Suite Rooms within its 30-room property in Shraddhanand Peth, Nagpur. Each Suite Room enquiry is handled directly by our hotel team to confirm availability and applicable room rates.",
      detailedDescription: null,
      interiorDesignInfo: null,
      roomLayoutInfo: null,
      comfortDetails: null,
    },
    coverImage: null,
    gallery: [
      {
        src: "/images/hotel/rooms/suites/suite-01.webp",
        alt: "Suite Room bedroom and seating space at ND Suites by Sagar",
        category: "Full Room View",
      },
      {
        src: "/images/hotel/rooms/suites/suite-02.webp",
        alt: "Suite Room bed and bedside vanity detail",
        category: "Interior Details",
      },
      {
        src: "/images/hotel/rooms/suites/suite-03.webp",
        alt: "Suite Room double vanity and glass shower bathroom",
        category: "Bathroom",
      },
      {
        src: "/images/hotel/rooms/suites/suite-04.webp",
        alt: "Suite Room window seating area with natural daylight",
        category: "Seating Area",
      },
    ],
    galleryCategoryTags: ["Full Room View", "Bedroom", "Seating Area", "Bathroom", "Interior Details"],
    bedConfiguration: null,
    roomSize: null,
    occupancy: null,
    specifications: {
      roomArea: null,
      bedType: null,
      maxOccupancy: null,
      smokingPolicy: null,
      floorInformation: null,
      viewInformation: null,
    },
    amenityGroups: EMPTY_AMENITY_GROUPS,
    amenities: [],
    price: null,
    seoTitle: "Suite Rooms (4 Rooms)",
    seoDescription:
      "Suite Rooms at ND Suites by Sagar, Nagpur — 4 rooms available. View gallery, room inventory, and submit a booking enquiry.",
    assetDirectory: "/images/hotel/rooms/suites",
  },
  {
    id: "business-twin",
    name: "Business Twin Rooms",
    slug: "business-twin-rooms",
    route: "/rooms/business-twin-rooms",
    quantity: 3,
    shortDescription:
      "Three guest rooms configured with twin beds for colleagues and shared business stays in Nagpur.",
    fullDescription: null,
    overview: {
      categoryIntroduction:
        "With three rooms in this category, Business Twin Rooms feature separate twin beds for guests travelling together on business or attending meetings at the property's 50-person conference hall.",
      detailedDescription: null,
      interiorDesignInfo: null,
      roomLayoutInfo: null,
      comfortDetails: null,
    },
    coverImage: null,
    gallery: [
      {
        src: "/images/hotel/rooms/business-twin/business-twin-01.webp",
        alt: "Business Twin Room wide view showing twin beds and desk",
        category: "Full Room View",
      },
      {
        src: "/images/hotel/rooms/business-twin/business-twin-02.webp",
        alt: "Business Twin Room twin bed arrangement and ambient lighting",
        category: "Bed Details",
      },
      {
        src: "/images/hotel/rooms/business-twin/business-twin-03.webp",
        alt: "Business Twin Room slate and walnut bathroom",
        category: "Bathroom",
      },
    ],
    galleryCategoryTags: ["Full Room View", "Bedroom", "Bed Details", "Bathroom", "Interior Details"],
    bedConfiguration: "Twin Beds",
    roomSize: null,
    occupancy: null,
    specifications: {
      roomArea: null,
      bedType: "Twin Beds",
      maxOccupancy: null,
      smokingPolicy: null,
      floorInformation: null,
      viewInformation: null,
    },
    amenityGroups: EMPTY_AMENITY_GROUPS,
    amenities: [],
    price: null,
    seoTitle: "Business Twin Rooms (3 Rooms)",
    seoDescription:
      "Business Twin Rooms at ND Suites by Sagar, Nagpur — 3 twin-bed rooms available. View room gallery and submit a booking enquiry.",
    assetDirectory: "/images/hotel/rooms/business-twin",
  },
  {
    id: "oak",
    name: "Oak Rooms",
    slug: "oak-rooms",
    route: "/rooms/oak-rooms",
    quantity: 10,
    shortDescription:
      "Ten Oak Rooms forming one-third of the 30-room accommodation inventory in Shraddhanand Peth, Nagpur.",
    fullDescription: null,
    overview: {
      categoryIntroduction:
        "ND Suites by Sagar offers ten Oak Rooms on South Ambazari Road, Nagpur. Guests staying in Oak Rooms enjoy direct access to the on-property fine dining restaurant and conference facilities.",
      detailedDescription: null,
      interiorDesignInfo: null,
      roomLayoutInfo: null,
      comfortDetails: null,
    },
    coverImage: null,
    gallery: [
      {
        src: "/images/hotel/rooms/oak/oak-01.webp",
        alt: "Oak Room wide guest bedroom interior",
        category: "Full Room View",
      },
      {
        src: "/images/hotel/rooms/oak/oak-02.webp",
        alt: "Oak Room seating corner and bedside lighting",
        category: "Seating Area",
      },
      {
        src: "/images/hotel/rooms/oak/oak-03.webp",
        alt: "Oak Room fluted oak vanity and stone bathroom",
        category: "Bathroom",
      },
      {
        src: "/images/hotel/rooms/oak/oak-04.webp",
        alt: "Oak Room slatted headboard and bedside lighting detail",
        category: "Bed Details",
      },
    ],
    galleryCategoryTags: ["Full Room View", "Bedroom", "Seating Area", "Bathroom", "Interior Details"],
    bedConfiguration: null,
    roomSize: null,
    occupancy: null,
    specifications: {
      roomArea: null,
      bedType: null,
      maxOccupancy: null,
      smokingPolicy: null,
      floorInformation: null,
      viewInformation: null,
    },
    amenityGroups: EMPTY_AMENITY_GROUPS,
    amenities: [],
    price: null,
    seoTitle: "Oak Rooms (10 Rooms)",
    seoDescription:
      "Oak Rooms at ND Suites by Sagar, Nagpur — 10 rooms available. View room gallery, inventory details, and submit a booking enquiry.",
    assetDirectory: "/images/hotel/rooms/oak",
  },
  {
    id: "maple",
    name: "Maple Rooms",
    slug: "maple-rooms",
    route: "/rooms/maple-rooms",
    quantity: 13,
    shortDescription:
      "Thirteen Maple Rooms representing the largest accommodation category at ND Suites by Sagar.",
    fullDescription: null,
    overview: {
      categoryIntroduction:
        "With thirteen rooms available, Maple Rooms constitute our largest guest room category at ND Suites by Sagar, accommodating solo visitors, families, and group stays in Nagpur.",
      detailedDescription: null,
      interiorDesignInfo: null,
      roomLayoutInfo: null,
      comfortDetails: null,
    },
    coverImage: null,
    gallery: [
      {
        src: "/images/hotel/rooms/maple/maple-01.webp",
        alt: "Maple Room wide view with warm maple wall paneling",
        category: "Full Room View",
      },
      {
        src: "/images/hotel/rooms/maple/maple-02.webp",
        alt: "Maple Room bedding and interior angle",
        category: "Bedroom",
      },
      {
        src: "/images/hotel/rooms/maple/maple-03.webp",
        alt: "Maple Room dressing vanity and bathroom",
        category: "Bathroom",
      },
    ],
    galleryCategoryTags: ["Full Room View", "Bedroom", "Bed Details", "Bathroom", "Interior Details"],
    bedConfiguration: null,
    roomSize: null,
    occupancy: null,
    specifications: {
      roomArea: null,
      bedType: null,
      maxOccupancy: null,
      smokingPolicy: null,
      floorInformation: null,
      viewInformation: null,
    },
    amenityGroups: EMPTY_AMENITY_GROUPS,
    amenities: [],
    price: null,
    seoTitle: "Maple Rooms (13 Rooms)",
    seoDescription:
      "Maple Rooms at ND Suites by Sagar, Nagpur — 13 rooms available. View room gallery and submit a booking enquiry.",
    assetDirectory: "/images/hotel/rooms/maple",
  },
];

export function getRoomCategoryBySlug(
  slug: RoomCategorySlug
): RoomCategoryData {
  const category = ROOM_CATEGORIES.find((item) => item.slug === slug);
  if (!category) {
    throw new Error(`Unknown room category slug: ${slug}`);
  }
  return category;
}
