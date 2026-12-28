"use client";

import { useState } from "react";
import { CategoryTabs, type CategoryFilter } from "./CategoryTabs";
import { EventCard } from "./EventCard";
import { dayKey, formatDay, guideDay } from "@/lib/format";
import type { FestivalEvent } from "@/lib/types";
import { useNow } from "@/lib/useNow";

type Props = {
  items: { event: FestivalEvent; placeText: string }[];
  dates: string[];
};

export function EventList({ items, dates }: Props) {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const now = useNow();
  const day = guideDay(dates, now);
  const shown = items.filter(({ event }) => filter === "all" || event.category === filter);

  return (
    <>
      <CategoryTabs value={filter} onChange={setFilter} />

      {now !== null && dayKey(now) !== day && (
        <p className="mt-3 px-1 text-sm text-sub">{formatDay(day)}の予定を表示しています</p>
      )}

      {shown.length === 0 ? (
        <p className="mt-8 text-center text-sub">この種別の企画はありません。</p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {shown.map(({ event, placeText }) => (
            <li key={event.id}>
              <EventCard event={event} placeText={placeText} day={day} now={now} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
