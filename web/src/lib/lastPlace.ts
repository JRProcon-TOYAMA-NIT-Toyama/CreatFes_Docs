"use client";

import { useSyncExternalStore } from "react";

const KEY = "crestfes-here";

/**
 * 最後にQRコードで読み取った場所ID。
 * 企画の詳細などほかのページへ移っても、現在地を忘れないために使う。
 * タブを閉じると消える（次の日に古い現在地を出さないため）。
 */
export function savePlaceId(placeId: string) {
  try {
    sessionStorage.setItem(KEY, placeId);
  } catch {
    // 保存できない設定のブラウザでは、今のページだけで現在地を出す
  }
}

function read(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

// 書き込んだあとは必ずページが変わって描き直されるので、変化の見張りはいらない
const subscribe = () => () => {};

export function useSavedPlaceId(): string | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
