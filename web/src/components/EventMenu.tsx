"use client";

import { Card } from "./Card";
import { todayOf, useEventEdit } from "@/lib/eventEdits";
import type { MenuItem } from "@/lib/types";
import { useNow } from "@/lib/useNow";

/** 詳細ページのメニューと値段 */
export function EventMenu({ eventId, menu: baseMenu }: { eventId: string; menu: MenuItem[] }) {
  const now = useNow();
  const edit = useEventEdit(eventId);
  const menu = edit?.menu ?? baseMenu;
  const { soldOutIds } = todayOf(edit, now);
  if (menu.length === 0) return null;

  return (
    <Card title="メニュー">
      <dl className="divide-y divide-dotted divide-sub/60">
        {menu.map((item) => {
          const soldOut = soldOutIds.includes(item.id);
          return (
            <div key={item.id} className="flex justify-between gap-4 py-2">
              <dt className={`min-w-0 break-words ${soldOut ? "text-sub line-through" : ""}`}>
                {item.name}
              </dt>
              <dd className="font-bold whitespace-nowrap">
                {soldOut ? (
                  <span className="text-accent">売り切れ</span>
                ) : (
                  `${item.price.toLocaleString("ja-JP")}円`
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </Card>
  );
}
