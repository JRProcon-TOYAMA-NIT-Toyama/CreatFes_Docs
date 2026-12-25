import { Screen } from "@/components/Screen";
import { Timetable } from "@/components/Timetable";
import { events, school, stageSlots } from "@/lib/data";

export default function TimetablePage() {
  const stages = events
    .filter((event) => event.category === "stage")
    .map((event) => ({
      id: event.id,
      name: event.name,
      slots: stageSlots
        .filter((slot) => slot.eventId === event.id)
        .toSorted((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt)),
    }));

  return (
    <Screen>
      <main className="px-3">
        <h1 className="px-1 pt-3 pb-4 text-[28px] font-bold">タイムテーブル</h1>
        <Timetable stages={stages} dates={school.dates} />
      </main>
    </Screen>
  );
}
