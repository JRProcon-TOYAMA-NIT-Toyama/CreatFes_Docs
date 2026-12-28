"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { QrScanner } from "./QrScanner";
import { SegmentTabs } from "./SegmentTabs";
import { placeLabel } from "@/lib/format";
import { savePlaceId, useSavedPlaceId } from "@/lib/lastPlace";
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
 * ?here=場所ID … QRコードから開いたとき、この画面で読み取ったとき。現在地の印を出す
 * ?event=企画ID … 詳細ページから開いたとき。その企画の場所を「行き先」として囲む
 * 一度読み取った現在地は覚えておき、行き先と同じ地図に両方出す
 */
export function FloorMap({ floors, places, events }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const urlPlaceId = params.get("here");
  const savedPlaceId = useSavedPlaceId();
  const hereId = urlPlaceId ?? savedPlaceId;
  const here = places.find((place) => place.id === hereId);
  const target = events.find((event) => event.id === params.get("event"));
  const targetPlace = places.find((place) => place.id === target?.placeId);

  const focusId = target?.placeId ?? here?.id;
  const focusFloor = floors.find((f) => f.areas.some((area) => area.placeId === focusId));
  // 手で選んだ階。別の行き先や現在地で開き直したら、選んだ階は忘れる
  const view = params.toString();
  const [picked, setPicked] = useState<{ floorId: string; view: string } | null>(null);
  const pickedId = picked?.view === view ? picked.floorId : null;
  const [scanning, setScanning] = useState(false);
  const floor =
    floors.find((f) => f.id === pickedId) ?? (focusId ? focusFloor : undefined) ?? floors[0];
  const showsHere = here && floor.areas.some((area) => area.placeId === here.id);

  // QRコードから開いたときの現在地を覚える。登録されていない場所は覚えない
  const newPlaceId = urlPlaceId !== null ? here?.id : undefined;
  useEffect(() => {
    if (newPlaceId) savePlaceId(newPlaceId);
  }, [newPlaceId]);

  function showHere(placeId: string) {
    setScanning(false);
    setPicked(null); // 手で選んだ階より、読み取った場所の階を優先する
    const next = new URLSearchParams({ here: placeId });
    if (target) next.set("event", target.id); // 行き先を選んでいたら、そのまま残す
    router.replace(`/map?${next}`);
  }

  return (
    <>
      <SegmentTabs
        label="階を選ぶ"
        tabs={floors.map((f) => ({ value: f.id, label: f.name }))}
        value={floor.id}
        onChange={(floorId) => setPicked({ floorId, view })}
      />

      {target && (
        <div className="mt-3 px-1">
          <p className="font-bold">
            行き先：{target.name}（{placeLabel(targetPlace)}）
          </p>
          {here && targetPlace && <p className="mt-1">{guideText(here, targetPlace)}</p>}
        </div>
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
        {here && <>最後に読み取った現在地は{placeLabel(here)}です。</>}
        {hereId && !here && <>このQRコードの場所は、マップに登録されていません。</>}
        {!hereId && <>教室のQRコードを読み取ると、現在地が表示されます。</>}
      </p>

      <button
        type="button"
        onClick={() => setScanning(true)}
        className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand font-bold text-white"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 8h3v3H8zM13 8h3v3h-3zM8 13h3v3H8zM13 13h3v3h-3z" />
        </svg>
        QRで現在地を読み取る
      </button>

      {scanning && (
        <QrScanner
          placeIds={places.map((place) => place.id)}
          onRead={showHere}
          onClose={() => setScanning(false)}
        />
      )}
    </>
  );
}

/** 現在地から行き先への、ひとことの案内 */
function guideText(here: Place, target: Place): string {
  if (here.id === target.id) return "今いる場所が行き先です。";
  if (here.building !== target.building) {
    return `今は${here.building}です。${target.building}へ移動してください。`;
  }
  if (here.floor !== target.floor) {
    const direction = here.floor < target.floor ? "上がって" : "下りて";
    return `今は${here.floor}階です。階段で${target.floor}階へ${direction}ください。`;
  }
  return "今いる階と同じ階です。";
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
      {highlighted && (
        <p className="mb-0.5 rounded bg-ink px-1.5 text-xs font-bold text-white">行き先</p>
      )}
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
