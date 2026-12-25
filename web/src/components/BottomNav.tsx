"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

  // 会計は係だけが使う画面なので、来場者向けのメニューを出さない
  if (pathname.startsWith("/register")) return null;

  return (
    <nav
      aria-label="メインメニュー"
      className="fixed inset-x-0 bottom-0 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {tabs.map((tab) => {
          // 詳細ページ（/events/…）は「企画」の中の画面として扱う
          const active =
            pathname === tab.href || (tab.href === "/" && pathname.startsWith("/events/"));
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`-mt-px flex h-16 flex-col items-center justify-center gap-1 border-t-3 text-xs font-bold ${
                  active ? "border-brand text-brand" : "border-transparent text-sub"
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
