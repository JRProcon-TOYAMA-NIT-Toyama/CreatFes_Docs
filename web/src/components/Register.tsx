"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LeaveDialog } from "./LeaveDialog";
import { MenuButton } from "./MenuButton";
import { PaymentPanel } from "./PaymentPanel";
import { todayOf, useEventEdit } from "@/lib/eventEdits";
import type { MenuItem } from "@/lib/types";
import { useNow } from "@/lib/useNow";

type Props = { eventId: string; shopName: string; menu: MenuItem[] };

/** 会計画面。計算はこの端末の中だけで行い、どこにも送らない */
export function Register({ eventId, shopName, menu: baseMenu }: Props) {
  const router = useRouter();
  const leaveDialogRef = useRef<HTMLDialogElement>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [received, setReceived] = useState(0);
  // 「次のお客さん」を間違えて押したときに戻すための、直前の会計
  const [last, setLast] = useState<{ counts: Record<string, number>; received: number } | null>(
    null,
  );

  // 係が「内容を変更」で変えたメニューと売り切れを使う
  const edit = useEventEdit(eventId);
  const menu = edit?.menu ?? baseMenu;
  const { soldOutIds } = todayOf(edit, useNow());

  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0);

  function change(id: string, diff: number) {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + diff) }));
  }

  const empty = received === 0 && Object.values(counts).every((count) => count === 0);

  /** 会計が済んだとき、注文をやめたときに空にする。間違えたら undo で戻せる */
  function clearOrder() {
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
          企画を選ぶ
        </Link>
      </div>
      {menu.length === 0 && (
        <p className="py-4 text-center">
          メニューがありません。「企画を選ぶ」から「内容を変更」で足してください。
        </p>
      )}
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
              soldOut={soldOutIds.includes(item.id)}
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
        onNext={clearOrder}
        onCancel={empty ? undefined : clearOrder}
        // 次の注文を入れ始めたら、上書きしないように戻せなくする
        onUndo={last && empty ? undo : undefined}
      />
      <LeaveDialog
        ref={leaveDialogRef}
        title="入力中の注文が消えます"
        stayLabel="会計を続ける"
        leaveLabel="消して戻る"
        onLeave={leave}
      />
    </main>
  );
}
