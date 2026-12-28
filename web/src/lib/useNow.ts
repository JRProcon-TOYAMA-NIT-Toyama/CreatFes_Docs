"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

// 当日でなくても OPEN/CLOSE を確かめられるように、URLに
// ?now=2027-10-23T13:10 を付けて開くと、その時刻（日本時間）から動き始める。
let offset: number | undefined;

function getOffset(): number {
  if (offset === undefined) {
    const value = new URLSearchParams(window.location.search).get("now") ?? "";
    const preview = Date.parse(`${value}:00+09:00`);
    offset = Number.isNaN(preview) ? 0 : preview - Date.now();
  }
  return offset;
}

export function isPreviewTime(): boolean {
  return getOffset() !== 0;
}

// 分が変わったときだけ画面を描き直す
function getMinute(): number {
  return Math.floor((Date.now() + getOffset()) / MINUTE) * MINUTE;
}

function subscribe(onChange: () => void): () => void {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

/** 今の時刻（分単位）。サーバーで作るHTMLには時刻を入れられないので、その間は null */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, getMinute, () => null);
}
