import type { Metadata } from "next";
import Link from "next/link";
import { EventIllustration } from "@/components/illustrations";
import { Screen } from "@/components/Screen";
import { events, findPlace, menuOf } from "@/lib/data";
import { placeLabel } from "@/lib/format";

// 係だけが使う画面なので、検索結果に出さない
export const metadata: Metadata = {
  title: "お店を選ぶ（係用） | CrestFes",
  robots: { index: false },
};

export default function RegisterShopsPage() {
  // メニューのある企画だけが会計を使う
  const shops = events.filter((event) => menuOf(event.id).length > 0);

  return (
    <Screen>
      <Link href="/" className="inline-flex h-11 items-center px-4 font-bold text-brand">
        ‹ 企画一覧に戻る
      </Link>
      <main className="px-3">
        <h1 className="px-1 text-[28px] font-bold">お店を選ぶ</h1>
        <p className="px-1 text-sm text-sub">係用の会計画面を開きます。</p>
        <ul className="mt-3 space-y-2.5">
          {shops.map((shop) => (
            <li key={shop.id}>
              <Link
                href={`/register/${shop.id}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-[0_2px_0_var(--color-line)] active:bg-paper"
              >
                <EventIllustration event={shop} className="size-18 shrink-0" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg leading-snug font-bold">{shop.name}</h2>
                  <p className="text-[13px] text-sub">{placeLabel(findPlace(shop.placeId))}</p>
                </div>
                <svg viewBox="0 0 8 14" className="w-2 shrink-0 text-sub" aria-hidden="true">
                  <path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Screen>
  );
}
