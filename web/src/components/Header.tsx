"use client";

import { formatDateTime } from "@/lib/format";
import { isPreviewTime, useNow } from "@/lib/useNow";

export function Header() {
  const now = useNow();

  return (
    <header className="flex items-start justify-between px-4 pt-3">
      <div className="-rotate-3 text-brand">
        <p className="font-serif text-[26px] leading-none font-bold italic">CrestFes</p>
        <svg viewBox="0 0 96 8" className="mt-0.5 w-24 text-accent" aria-hidden="true">
          <path d="M2 6C30 2 62 1 94 3 64 3 34 4 2 6z" fill="currentColor" stroke="currentColor" />
        </svg>
      </div>
      {now !== null && (
        <p className="pt-1 text-sm font-bold text-brand">
          {isPreviewTime() && <span className="mr-2 text-accent">確認用</span>}
          {formatDateTime(now)}
        </p>
      )}
    </header>
  );
}
