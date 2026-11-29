import type { Metadata } from "next";
import { getRoomCategoryBySlug } from "@/config/hotel";
import { buildRoomCategoryMetadata } from "@/lib/roomMetadata";
import { RoomCategoryDetailTemplate } from "@/components/rooms/RoomCategoryDetailTemplate";

export const metadata: Metadata = buildRoomCategoryMetadata("maple-rooms");

export default function MapleRoomsPage() {
  const room = getRoomCategoryBySlug("maple-rooms");
  return <RoomCategoryDetailTemplate room={room} />;
}
