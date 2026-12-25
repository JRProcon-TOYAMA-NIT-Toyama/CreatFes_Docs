import schoolJson from "@/data/school.json";
import floorsJson from "@/data/floors.json";
import placesJson from "@/data/places.json";
import eventsJson from "@/data/events.json";
import menuItemsJson from "@/data/menu_items.json";
import stageSlotsJson from "@/data/stage_slots.json";
import type { FestivalEvent, Floor, MenuItem, Place, School, StageSlot } from "./types";

export const school: School = schoolJson;
export const places: Place[] = placesJson;
export const floors: Floor[] = floorsJson;
export const events: FestivalEvent[] = eventsJson as FestivalEvent[];
export const menuItems: MenuItem[] = menuItemsJson;
export const stageSlots: StageSlot[] = stageSlotsJson;

export function findPlace(id: string): Place | undefined {
  return places.find((p) => p.id === id);
}

export function findEvent(id: string): FestivalEvent | undefined {
  return events.find((e) => e.id === id);
}

export function menuOf(eventId: string): MenuItem[] {
  return menuItems.filter((item) => item.eventId === eventId);
}
