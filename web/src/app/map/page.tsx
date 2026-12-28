import { Suspense } from "react";
import { FloorMap } from "@/components/FloorMap";
import { Screen } from "@/components/Screen";
import { events, floors, places } from "@/lib/data";

export default function MapPage() {
  return (
    <Screen>
      <main className="px-3">
        <h1 className="px-1 pt-3 pb-4 text-[28px] font-bold">校内マップ</h1>
        <Suspense fallback={null}>
          <FloorMap floors={floors} places={places} events={events} />
        </Suspense>
      </main>
    </Screen>
  );
}
