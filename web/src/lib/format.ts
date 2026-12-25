import type { Place, TimeRange } from "./types";

// 見る人のスマホの設定に関係なく、いつも日本時間で表示する
const timeZone = "Asia/Tokyo";

const dayKeyFormat = new Intl.DateTimeFormat("sv-SE", { timeZone });
const dayFormat = new Intl.DateTimeFormat("ja-JP", {
  timeZone,
  month: "long",
  day: "numeric",
  weekday: "short",
});
const timeFormat = new Intl.DateTimeFormat("ja-JP", {
  timeZone,
  hour: "numeric",
  minute: "2-digit",
});

/** 時刻から日本時間の日付（YYYY-MM-DD）を出す */
export function dayKey(time: number): string {
  return dayKeyFormat.format(time);
}

function dayText(time: number): string {
  const part = Object.fromEntries(dayFormat.formatToParts(time).map((p) => [p.type, p.value]));
  return `${part.month}月${part.day}日（${part.weekday}）`;
}

/** "2027-10-23" → 「10月23日（土）」 */
export function formatDay(day: string): string {
  return dayText(Date.parse(`${day}T00:00:00+09:00`));
}

/** 「10月23日（土） 13:10」 */
export function formatDateTime(time: number): string {
  return `${dayText(time)} ${timeFormat.format(time)}`;
}

/** 「10:00〜12:00」 */
export function formatRange(range: TimeRange): string {
  return `${timeFormat.format(Date.parse(range.startsAt))}〜${timeFormat.format(Date.parse(range.endsAt))}`;
}

/** 今日が開催日なら今日、開催前なら次の開催日、終わったあとは最終日 */
export function guideDay(dates: string[], now: number | null): string {
  if (now === null) return dates[0];
  const today = dayKey(now);
  return dates.find((date) => date >= today) ?? dates[dates.length - 1];
}

export function hoursOn(ranges: TimeRange[], day: string): TimeRange[] {
  return ranges.filter((r) => dayKey(Date.parse(r.startsAt)) === day);
}

/** 始まりの時刻ちょうどは OPEN、終わりの時刻ちょうどは CLOSE */
export function isOpen(ranges: TimeRange[], now: number): boolean {
  return ranges.some((r) => Date.parse(r.startsAt) <= now && now < Date.parse(r.endsAt));
}

/** 「本館1階 101教室」。教室名に建物名が入っていれば教室名だけ */
export function placeLabel(place: Place | undefined): string {
  if (!place) return "場所未定";
  if (place.roomName.startsWith(place.building)) return place.roomName;
  return `${place.building}${place.floor}階 ${place.roomName}`;
}
