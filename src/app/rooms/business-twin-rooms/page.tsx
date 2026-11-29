import type { Metadata } from "next";
import { getRoomCategoryBySlug } from "@/config/hotel";
import { buildRoomCategoryMetadata } from "@/lib/roomMetadata";
import { RoomCategoryDetailTemplate } from "@/components/rooms/RoomCategoryDetailTemplate";

export const metadata: Metadata = buildRoomCategoryMetadata(
  "business-twin-rooms"
);

export default function BusinessTwinRoomsPage() {
  const room = getRoomCategoryBySlug("business-twin-rooms");
  return <RoomCategoryDetailTemplate room={room} />;
}
