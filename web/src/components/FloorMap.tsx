"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SegmentTabs } from "./SegmentTabs";
import { placeLabel } from "@/lib/format";
import {
  categoryLabels,
  type EventCategory,
  type FestivalEvent,
  type Floor,
  type FloorArea,
  type Place,
} from "@/lib/types";

const categoryColors: Record<EventCategory, string> = {
  shop: "bg-[#ffeab0]",
  class: "bg-[#d6e4ff]",
  club: "bg-[#d3f0dc]",
  stage: "bg-[#eddcf8]",
};

type Props = { floors: Floor[]; places: Place[]; events: FestivalEvent[] };

/**
 * URLで最初の表示が変わる。
 * ?here=場所ID … QRコードから開いたとき。現在地の印を出す
 * ?event=企画ID … 詳細ページから開いたとき。その企画の場所を囲む
 */
export function FloorMap({ floors, places, events }: Props) {
  const params = useSearchParams();
  const hereId = params.get("here");
  const here = places.find((place) => place.id === hereId);
  const target = events.find((event) => event.id === params.get("event"));

  const focusId = target?.placeId ?? here?.id;
  const focusFloor = floors.find((f) => f.areas.some((area) => area.placeId === focusId));
  const [picked, setPicked] = useState<string | null>(null);
  const floor =
    floors.find((f) => f.id === picked) ?? (focusId ? focusFloor : undefined) ?? floors[0];
  const showsHere = here && floor.areas.some((area) => area.placeId === here.id);

  return (
    <>
      <SegmentTabs
        label="階を選ぶ"
        tabs={floors.map((f) => ({ value: f.id, label: f.name }))}
        value={floor.id}
        onChange={setPicked}
      />

      {target && (
        <p className="mt-3 px-1 font-bold">
          {target.name}：{placeLabel(places.find((place) => place.id === target.placeId))}
        </p>
      )}

      <div className="relative mt-3 aspect-[5/6] overflow-hidden rounded-2xl border-2 border-sub bg-white">
        {floor.areas.map((area) => (
          <Area
            key={area.label}
            area={area}
            events={events.filter((event) => area.placeId && event.placeId === area.placeId)}
            highlighted={target !== undefined && area.placeId === target.placeId}
          />
        ))}
        {showsHere && (
          <p
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-bold whitespace-nowrap text-white"
            style={{ left: `${here.x}%`, top: `${here.y}%` }}
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-white" />
            現在地
          </p>
        )}
      </div>

      <p className="mt-3 px-1 text-sm">
        {here && <>現在地は{placeLabel(here)}です。</>}
        {hereId && !here && <>このQRコードの場所は、マップに登録されていません。</>}
        {!hereId && <>教室のQRコードから開くと、現在地が表示されます。</>}
      </p>
    </>
  );
}

type AreaProps = { area: FloorArea; events: FestivalEvent[]; highlighted: boolean };

function Area({ area, events, highlighted }: AreaProps) {
  return (
    <div
      className={`absolute flex flex-col items-center justify-center border border-sub/70 p-1 text-center ${
        events.length > 0 ? categoryColors[events[0].category] : "bg-white"
      } ${highlighted ? "z-10 outline-4 -outline-offset-4 outline-accent" : ""}`}
      style={{
        left: `${area.x}%`,
        top: `${area.y}%`,
        width: `${area.width}%`,
        height: `${area.height}%`,
      }}
    >
      <p className={events.length > 0 ? "text-xs font-bold" : "text-sm"}>{area.label}</p>
      {events.map((event) => (
        <Link
          key={event.id}
          href={`/events/${event.id}`}
          // 企画が1つだけの教室は、教室のどこを押しても詳細を開けるようにする
          className={events.length === 1 ? "after:absolute after:inset-0" : "py-1"}
        >
          <span className="block text-sm leading-snug font-bold">{event.name}</span>
          <span className="block text-xs">{categoryLabels[event.category]}</span>
        </Link>
      ))}
    </div>
  );
}
