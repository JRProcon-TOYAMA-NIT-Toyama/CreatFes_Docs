import Link from "next/link";
import { EventList } from "@/components/EventList";
import { Screen } from "@/components/Screen";
import { SchoolArt } from "@/components/illustrations";
import { events, findPlace, school } from "@/lib/data";
import { placeLabel } from "@/lib/format";

export default function Home() {
  const items = events.map((event) => ({
    event,
    placeText: placeLabel(findPlace(event.placeId)),
  }));

  return (
    <Screen>
      <main className="px-3">
        <div className="flex items-end justify-between px-1">
          <h1 className="pb-3 text-[28px] font-bold">企画一覧</h1>
          <SchoolArt className="-mt-3 w-40" />
        </div>
        <EventList items={items} dates={school.dates} />
        <p className="mt-4 text-center">
          <Link
            href="/register"
            className="inline-flex h-11 items-center px-4 text-sm text-sub underline"
          >
            係の方はこちら
          </Link>
        </p>
      </main>
    </Screen>
  );
}
