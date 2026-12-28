"use client";

import { useState } from "react";
import Link from "next/link";
import { SegmentTabs } from "./SegmentTabs";
import { TimetableRow } from "./TimetableRow";
import { formatShortDay, guideDay, hoursOn } from "@/lib/format";
import type { StageSlot } from "@/lib/types";
import { useNow } from "@/lib/useNow";

type Props = {
  stages: { id: string; name: string; slots: StageSlot[] }[];
  dates: string[];
};

export function Timetable({ stages, dates }: Props) {
  const now = useNow();
  // 自分で選ぶまでは、今日（開催日でなければ次の開催日）を出す
  const [picked, setPicked] = useState<string | null>(null);
  const day = picked ?? guideDay(dates, now);

  return (
    <>
      <SegmentTabs
        label="日を選ぶ"
        tabs={dates.map((date, i) => ({ value: date, label: `${formatShortDay(date)}${i + 1}日目` }))}
        value={day}
        onChange={setPicked}
      />
      {stages.map((stage) => {
        const slots = hoursOn(stage.slots, day);
        return (
          <section key={stage.id} className="mt-3">
            <h2 className="px-1">
              <Link href={`/events/${stage.id}`} className="inline-block py-1 font-bold text-brand">
                {stage.name}
              </Link>
            </h2>
            {slots.length === 0 ? (
              <p className="mt-2 px-1 text-sub">この日の出演はありません。</p>
            ) : (
              <ul className="mt-1 space-y-2">
                {slots.map((slot) => (
                  <li key={slot.id}>
                    <TimetableRow slot={slot} now={now} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}
