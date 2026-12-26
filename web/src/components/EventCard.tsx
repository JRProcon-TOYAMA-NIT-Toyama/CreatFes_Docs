import type { ReactNode } from "react";
import Link from "next/link";
import { EventIllustration } from "./illustrations";
import { OpenBadge } from "./OpenBadge";
import { isEventOpen, useEventEdit } from "@/lib/eventEdits";
import { formatRange, hoursOn } from "@/lib/format";
import { categoryLabels, type FestivalEvent } from "@/lib/types";

type Props = {
  event: FestivalEvent;
  placeText: string;
  /** 営業時間を出す日（YYYY-MM-DD） */
  day: string;
  now: number | null;
};

export function EventCard({ event, placeText, day, now }: Props) {
  const hours = hoursOn(event.openHours, day);
  const edit = useEventEdit(event.id);

  return (
    <Link
      href={`/events/${event.id}`}
      className="flex items-center gap-3 rounded-2xl border border-line bg-white py-2.5 pr-3 pl-3 shadow-[0_2px_0_var(--color-line)] active:bg-paper"
    >
      <EventIllustration event={event} className="size-18 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-brand">{categoryLabels[event.category]}</span>
          {now !== null && <OpenBadge open={isEventOpen(event, edit, now)} />}
        </div>
        <h2 className="text-lg leading-snug font-bold">{event.name}</h2>
        <p className="mt-0.5 flex items-start gap-1 text-[13px] text-sub">
          <InfoIcon>
            <path d="M12 21c4-5 7-8 7-11.5a7 7 0 1 0-14 0C5 13 8 16 12 21zM12 7.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z" />
          </InfoIcon>
          {placeText}
        </p>
        <p className="flex items-start gap-1 text-[13px] text-sub">
          <InfoIcon>
            <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />
          </InfoIcon>
          <span>
            {hours.length === 0 && "この日はお休み"}
            {hours.map((range, i) => (
              <span key={range.startsAt} className="inline-block">
                {formatRange(range)}
                {i < hours.length - 1 && "、"}
              </span>
            ))}
          </span>
        </p>
      </div>
      <svg viewBox="0 0 8 14" className="w-2 shrink-0 text-sub" aria-hidden="true">
        <path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    </Link>
  );
}

function InfoIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 size-4 shrink-0 text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
