"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SlidingPill } from "./SlidingPill";

const tabs: { href: string; label: string; icon: ReactNode }[] = [
  {
    href: "/",
    label: "企画",
    icon: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  },
  {
    href: "/timetable",
    label: "タイムテーブル",
    icon: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />,
  },
  {
    href: "/map",
    label: "マップ",
    icon: <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />,
  },
];

export function BottomNav() {
  const pathname = usePathname();
  const [firstPathname] = useState(pathname);

  // 押したタブ。次のページの準備を待たずに、青い丸を先に動かすために使う
  const [pressed, setPressed] = useState<string | null>(null);
  // ページが変わったら、実際に開いているページに合わせる（戻るボタンでもずれない）
  const [shownPathname, setShownPathname] = useState(pathname);
  if (shownPathname !== pathname) {
    setShownPathname(pathname);
    setPressed(null);
  }

  // 最初に開いたページはすぐ見せ、2ページ目からフェードインさせる（globals.css の page-fade）
  useLayoutEffect(() => {
    if (pathname !== firstPathname) document.documentElement.dataset.navigated = "";
  }, [pathname, firstPathname]);

  // 会計は係だけが使う画面なので、来場者向けのメニューを出さない
  if (pathname.startsWith("/register")) return null;

  // 詳細ページ（/events/…）は「企画」の中の画面として扱う
  const current = pressed ?? (pathname.startsWith("/events/") ? "/" : pathname);
  const activeIndex = tabs.findIndex((tab) => tab.href === current);

  return (
    <nav
      aria-label="メインメニュー"
      // バーの左右の空いた所は、下にある内容を押せるようにする
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <ul className="pointer-events-auto relative mx-auto grid max-w-md grid-cols-3 gap-1 rounded-full border border-line bg-white p-1.5 shadow-[0_4px_16px_rgb(20_33_61/0.18)]">
        {activeIndex >= 0 && <SlidingPill as="li" index={activeIndex} />}
        {tabs.map((tab, index) => {
          const active = index === activeIndex;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                onNavigate={() => setPressed(tab.href)}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-bold transition-colors duration-250 ease-out motion-reduce:transition-none ${
                  active ? "text-white" : "text-sub"
                }`}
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
                  {tab.icon}
                </svg>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
