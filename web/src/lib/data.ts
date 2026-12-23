import schoolJson from "@/data/school.json";
import placesJson from "@/data/places.json";
import eventsJson from "@/data/events.json";
import menuItemsJson from "@/data/menu_items.json";
import stageSlotsJson from "@/data/stage_slots.json";
import type { FestivalEvent, MenuItem, Place, School, StageSlot } from "./types";

export const school: School = schoolJson;
export const places: Place[] = placesJson;
export const events: FestivalEvent[] = eventsJson as FestivalEvent[];
export const menuItems: MenuItem[] = menuItemsJson;
export const stageSlots: StageSlot[] = stageSlotsJson;

export function findPlace(id: string): Place | undefined {
  return places.find((p) => p.id === id);
}
