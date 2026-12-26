"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MenuButton } from "./MenuButton";
import { PaymentPanel } from "./PaymentPanel";
import type { MenuItem } from "@/lib/types";

/** 会計画面。計算はこの端末の中だけで行い、どこにも送らない */
export function Register({ shopName, menu }: { shopName: string; menu: MenuItem[] }) {
  const router = useRouter();
  const leaveDialogRef = useRef<HTMLDialogElement>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [received, setReceived] = useState(0);
  // 「次のお客さん」を間違えて押したときに戻すための、直前の会計
  const [last, setLast] = useState<{ counts: Record<string, number>; received: number } | null>(
    null,
  );

  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0);

  function change(id: string, diff: number) {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + diff) }));
  }

  const empty = received === 0 && Object.values(counts).every((count) => count === 0);

  function next() {
    if (empty) return; // 2回続けて押しても、直前の会計を忘れない
    setLast({ counts, received });
    setCounts({});
    setReceived(0);
  }

  function undo() {
    if (!last) return;
    setCounts(last.counts);
    setReceived(last.received);
    setLast(null);
  }

  function leave() {
    // 画面を離れても入力は残ることがあるので、ここで消しておく
    setCounts({});
    setReceived(0);
    setLast(null);
    leaveDialogRef.current?.close();
    router.push("/register");
  }

  // 品数が少ないうちは1列にして、ボタンをできるだけ大きくする
  const large = menu.length <= 4;

  return (
    <main className="mx-auto flex h-dvh w-full max-w-md touch-manipulation flex-col px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <div className="flex h-12 shrink-0 items-center justify-between gap-2 px-1 short:h-11">
        <h1 className="truncate text-xl font-bold text-brand">{shopName}　会計</h1>
        <Link
          href="/register"
          onNavigate={(event) => {
            if (empty) return;
            event.preventDefault();
            leaveDialogRef.current?.showModal();
          }}
          className="inline-flex h-11 shrink-0 items-center text-sm font-bold text-brand underline"
        >
          お店を選ぶ
        </Link>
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
        onExact={() => setReceived(total)}
        onNext={next}
        // 次の注文を入れ始めたら、上書きしないように戻せなくする
        onUndo={last && empty ? undo : undefined}
      />
      <dialog
        ref={leaveDialogRef}
        aria-labelledby="leave-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-5 text-ink backdrop:bg-ink/60"
      >
        <h2 id="leave-title" className="text-center text-lg font-bold">
          入力中の注文が消えます
        </h2>
        <button
          type="button"
          onClick={() => leaveDialogRef.current?.close()}
          className="mt-4 h-13 w-full rounded-xl bg-brand text-lg font-bold text-white active:opacity-80"
        >
          会計を続ける
        </button>
        <button
          type="button"
          onClick={leave}
          className="mt-2 h-13 w-full rounded-xl border border-line bg-white font-bold text-accent active:bg-line"
        >
          消して戻る
        </button>
      </dialog>
    </main>
  );
}
