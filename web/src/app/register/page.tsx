import type { Metadata } from "next";
import Link from "next/link";
import { EventIllustration } from "@/components/illustrations";
import { Screen } from "@/components/Screen";
import { events, findPlace, menuOf } from "@/lib/data";
import { placeLabel } from "@/lib/format";

// 係だけが使う画面なので、検索結果に出さない
export const metadata: Metadata = {
  title: "企画を選ぶ（係用） | CrestFes",
  robots: { index: false },
};

const linkClass = "flex h-12 flex-1 items-center justify-center rounded-xl font-bold";

export default function RegisterEventsPage() {
  return (
    <Screen>
      <Link href="/" className="inline-flex h-11 items-center px-4 font-bold text-brand">
        ‹ 企画一覧に戻る
      </Link>
      <main className="px-3">
        <h1 className="px-1 text-[28px] font-bold">担当の企画を選ぶ</h1>
        <p className="px-1 text-sm text-sub">係用の画面を開きます。</p>
        <ul className="mt-3 space-y-2.5">
          {events.map((event) => (
            <li
              key={event.id}
              className="rounded-2xl border border-line bg-white p-3 shadow-[0_2px_0_var(--color-line)]"
            >
              <div className="flex items-center gap-3">
                <EventIllustration event={event} className="size-14 shrink-0" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg leading-snug font-bold">{event.name}</h2>
                  <p className="text-[13px] text-sub">{placeLabel(findPlace(event.placeId))}</p>
                </div>
              </div>
              <div className="mt-2.5 flex gap-2">
                {/* 会計を使うのは、メニューのある企画だけ */}
                {menuOf(event.id).length > 0 && (
                  <Link href={`/register/${event.id}`} className={`${linkClass} bg-brand text-white`}>
                    会計
                  </Link>
                )}
                <Link
                  href={`/register/${event.id}/edit`}
                  className={`${linkClass} border border-brand text-brand`}
                >
                  内容を変更
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </Screen>
  );
}
