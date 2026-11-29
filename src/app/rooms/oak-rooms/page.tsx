import type { Metadata } from "next";
import { getRoomCategoryBySlug } from "@/config/hotel";
import { buildRoomCategoryMetadata } from "@/lib/roomMetadata";
import { RoomCategoryDetailTemplate } from "@/components/rooms/RoomCategoryDetailTemplate";

export const metadata: Metadata = buildRoomCategoryMetadata("oak-rooms");

export default function OakRoomsPage() {
  const room = getRoomCategoryBySlug("oak-rooms");
  return <RoomCategoryDetailTemplate room={room} />;
}
