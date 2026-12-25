"use client";

import { useState } from "react";
import { MenuButton } from "./MenuButton";
import { PaymentPanel } from "./PaymentPanel";
import type { MenuItem } from "@/lib/types";

/** 会計画面。計算はこの端末の中だけで行い、どこにも送らない */
export function Register({ shopName, menu }: { shopName: string; menu: MenuItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [received, setReceived] = useState(0);

  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0);

  function change(id: string, diff: number) {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + diff) }));
  }

  function reset() {
    setCounts({});
    setReceived(0);
  }

  // 品数が少ないうちは1列にして、ボタンをできるだけ大きくする
  const large = menu.length <= 4;

  return (
    <main className="mx-auto flex h-dvh w-full max-w-md touch-manipulation flex-col px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <div className="flex items-center justify-between px-1 py-2.5 short:py-1.5">
        <h1 className="text-xl font-bold text-brand">{shopName}　会計</h1>
        <span className="text-sm font-bold text-brand">係用</span>
      </div>
      <ul
        className={`grid min-h-0 flex-1 gap-2 short:gap-1.5 overflow-y-auto pb-1 ${
          large ? "auto-rows-[minmax(4.5rem,1fr)]" : "auto-rows-[minmax(4.75rem,1fr)] grid-cols-2"
        }`}
      >
        {menu.map((item) => (
          <li key={item.id}>
            <MenuButton
              item={item}
              count={counts[item.id] ?? 0}
              large={large}
              onAdd={() => change(item.id, 1)}
              onRemove={() => change(item.id, -1)}
            />
          </li>
        ))}
      </ul>
      <PaymentPanel
        total={total}
        received={received}
        onReceive={(yen) => setReceived((prev) => prev + yen)}
        onClear={() => setReceived(0)}
        onNext={reset}
      />
    </main>
  );
}
