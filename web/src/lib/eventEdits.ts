"use client";

import { useSyncExternalStore } from "react";
import { dayKey, isOpen } from "./format";
import type { FestivalEvent, MenuItem } from "./types";

// 係が変えた内容の置き場所（プレ版）。
// 今はこの端末のブラウザ（localStorage）だけに保存する。ほかの人の画面には出ない。
// DBを入れるときは、このファイルの読み書き（load と save）を差し替える。

const KEY = "crestfes-edits-v1";

/** auto は営業時間から自動で決める */
export type OpenStatus = "auto" | "open" | "closed";

type TodayEdit = {
  /** 変えた日（YYYY-MM-DD）。次の日まで「閉店」が残らないように、この日だけ使う */
  day: string;
  status: OpenStatus;
  soldOutIds: string[];
};

export type EventEdit = {
  description?: string;
  menu?: MenuItem[];
  today?: TodayEdit;
};

type Edits = Record<string, EventEdit>;

const noEdits: Edits = {};
const listeners = new Set<() => void>();
let cacheText: string | null = null;
let cache: Edits = noEdits;

function load(): Edits {
  let text: string | null;
  try {
    text = localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  // 中身が同じ間は同じものを返す（違うものを返すと、画面が描き直され続ける）
  if (text !== cacheText) {
    cacheText = text;
    try {
      cache = text ? (JSON.parse(text) as Edits) : noEdits;
    } catch {
      cache = noEdits;
    }
  }
  return cache;
}

/** 保存できたら true */
function save(edits: Edits): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(edits));
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 同じ端末の別のタブで変えたときに届く
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useEventEdit(eventId: string): EventEdit | undefined {
  return useSyncExternalStore(subscribe, load, () => noEdits)[eventId];
}

export function updateEventEdit(eventId: string, change: Partial<EventEdit>): boolean {
  const edits = load();
  return save({ ...edits, [eventId]: { ...edits[eventId], ...change } });
}

/** 変えた内容をすべて消して、はじめの内容に戻す */
export function resetEventEdit(eventId: string): boolean {
  const edits = { ...load() };
  delete edits[eventId];
  return save(edits);
}

/** 今日の状態。日が変わっていたら、変える前の状態を返す */
export function todayOf(edit: EventEdit | undefined, now: number | null): TodayEdit {
  const day = now === null ? "" : dayKey(now);
  if (edit?.today && edit.today.day === day) return edit.today;
  return { day, status: "auto", soldOutIds: [] };
}

/** 係が手で変えた状態を優先し、なければ営業時間から決める */
export function isEventOpen(
  event: FestivalEvent,
  edit: EventEdit | undefined,
  now: number,
): boolean {
  const { status } = todayOf(edit, now);
  return status === "auto" ? isOpen(event.openHours, now) : status === "open";
}
