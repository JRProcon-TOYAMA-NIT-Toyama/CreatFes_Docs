import { formatTime } from "@/lib/format";
import type { StageSlot } from "@/lib/types";

export function TimetableRow({ slot, now }: { slot: StageSlot; now: number | null }) {
  const ended = now !== null && Date.parse(slot.endsAt) <= now;
  const playing = now !== null && !ended && Date.parse(slot.startsAt) <= now;

  let look = "border-line bg-white";
  if (playing) look = "border-brand bg-brand text-white";
  else if (ended) look = "border-line bg-white/50 text-sub";

  return (
    <div
      aria-current={playing ? "time" : undefined}
      className={`flex min-h-19 items-center gap-4 rounded-xl border px-3.5 py-2 shadow-[0_2px_0_var(--color-line)] ${look}`}
    >
      <p className="w-14 shrink-0 font-bold">
        <span className="block text-xl leading-tight">{formatTime(slot.startsAt)}</span>
        <span className="block text-[13px]">〜{formatTime(slot.endsAt)}</span>
      </p>
      <h3 className="min-w-0 flex-1 font-bold">{slot.title}</h3>
      {now !== null && (
        <span
          className={`shrink-0 text-[13px] font-bold ${playing ? "rounded bg-sun px-1.5 py-1 text-ink" : ""}`}
        >
          {playing ? "出演中" : ended ? "終了" : "予定"}
        </span>
      )}
    </div>
  );
}
