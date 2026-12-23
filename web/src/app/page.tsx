import Image from "next/image";
import { categoryImages, categoryLabels } from "@/lib/types";
import { events, findPlace, school } from "@/lib/data";

// 仮のトップページ。一覧・詳細はこのあとのブランチで作り込む。
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 p-4">
      <h1 className="text-2xl font-bold">{school.festivalName}</h1>
      <p className="mt-1 text-sm text-zinc-500">{school.name}</p>

      <ul className="mt-6 space-y-3">
        {events.map((event) => {
          const place = findPlace(event.placeId);
          return (
            <li
              key={event.id}
              className="flex items-center gap-3 rounded-lg border border-zinc-200 p-3"
            >
              <Image
                src={categoryImages[event.category]}
                alt=""
                width={56}
                height={56}
                className="rounded-md"
              />
              <div>
                <p className="text-xs text-zinc-500">{categoryLabels[event.category]}</p>
                <p className="font-semibold">{event.name}</p>
                <p className="text-sm text-zinc-600">{place?.roomName ?? "場所未定"}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
