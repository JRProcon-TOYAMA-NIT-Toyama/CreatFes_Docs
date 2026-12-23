// 学校ごとに差し替えるデータの型。
// src/data/*.json はこの型に合わせて書く。
// あとでDBに移すときは1ファイル＝1テーブル（openHours だけは別テーブルに分ける）。

export type School = {
  name: string;
  festivalName: string;
  /** 開催日（YYYY-MM-DD） */
  dates: string[];
  themeColor: string;
};

export type Place = {
  id: string;
  building: string;
  floor: number;
  roomName: string;
  /** フロアマップ画像上の位置（0〜100 の割合） */
  x: number;
  y: number;
};

/** 時間帯。ISO 8601、日本時間 +09:00 */
export type TimeRange = {
  startsAt: string;
  endsAt: string;
};

export type EventCategory = "shop" | "class" | "club" | "stage";

export type FestivalEvent = {
  id: string;
  name: string;
  category: EventCategory;
  placeId: string;
  description: string;
  /** 営業時間。2日間開く、昼休みで閉まる場合は時間帯を分けて並べる */
  openHours: TimeRange[];
};

/** ステージの出演枠。タイムテーブルに出し、企画一覧には出さない */
export type StageSlot = TimeRange & {
  id: string;
  /** 種別が stage の企画のID */
  eventId: string;
  title: string;
};

export type MenuItem = {
  id: string;
  eventId: string;
  name: string;
  /** 円 */
  price: number;
};

export const categoryLabels: Record<EventCategory, string> = {
  shop: "出店",
  class: "クラス展示",
  club: "部活展示",
  stage: "ステージ",
};

/** 写真の代わりに出す、種別ごとのイラスト（public/categories/） */
export const categoryImages: Record<EventCategory, string> = {
  shop: "/categories/shop.svg",
  class: "/categories/class.svg",
  club: "/categories/club.svg",
  stage: "/categories/stage.svg",
};
