"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card } from "./Card";
import { LeaveDialog } from "./LeaveDialog";
import { OpenBadge } from "./OpenBadge";
import {
  isEventOpen,
  resetEventEdit,
  todayOf,
  updateEventEdit,
  useEventEdit,
  type OpenStatus,
} from "@/lib/eventEdits";
import type { FestivalEvent, MenuItem } from "@/lib/types";
import { useNow } from "@/lib/useNow";

const statuses: { value: OpenStatus; label: string }[] = [
  { value: "auto", label: "時間どおり" },
  { value: "open", label: "OPEN" },
  { value: "closed", label: "CLOSE" },
];

const inputClass = "rounded-lg border border-sub/50 bg-white px-3 text-base";

/** 入力の途中では、値段は数字になっていないこともあるので文字で持つ */
type FormItem = { id: string; name: string; price: string };
type Form = { description: string; menu: FormItem[] };

type Props = { event: FestivalEvent; menu: MenuItem[] };

/** 係が自分の企画の内容を変える画面（プレ版） */
export function EventEditor({ event, menu: baseMenu }: Props) {
  const router = useRouter();
  const leaveDialogRef = useRef<HTMLDialogElement>(null);
  const now = useNow();
  const edit = useEventEdit(event.id);
  const today = todayOf(edit, now);
  const menu = edit?.menu ?? baseMenu;

  // 入力の途中の内容。null の間は、保存してある内容をそのまま見せる
  const [draft, setDraft] = useState<Form | null>(null);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  // うまくいった知らせは、少ししたら消す。直してほしいことは出したままにする
  useEffect(() => {
    if (!message || message.error) return;
    const timer = setTimeout(() => setMessage(null), 2500);
    return () => clearTimeout(timer);
  }, [message]);

  const form = draft ?? {
    description: edit?.description ?? event.description,
    menu: menu.map((item) => ({ id: item.id, name: item.name, price: String(item.price) })),
  };
  // メニューのない展示などでは、メニューの欄を出さない
  const hasMenu = event.category === "shop" || baseMenu.length > 0;

  function report(saved: boolean, text: string) {
    setMessage(
      saved
        ? { text, error: false }
        : { text: "保存できませんでした。ブラウザの設定を確かめてください。", error: true },
    );
  }

  function setToday(change: Partial<typeof today>) {
    report(updateEventEdit(event.id, { today: { ...today, ...change } }), "変更しました");
  }

  function changeForm(next: Form) {
    setDraft(next);
    setMessage(null);
  }

  function changeItem(id: string, change: Partial<FormItem>) {
    changeForm({
      ...form,
      menu: form.menu.map((item) => (item.id === id ? { ...item, ...change } : item)),
    });
  }

  function saveForm() {
    const problem = findProblem(form);
    if (problem) {
      setMessage({ text: problem, error: true });
      return;
    }
    const saved = updateEventEdit(event.id, {
      description: form.description.trim(),
      ...(hasMenu && {
        menu: form.menu.map((item) => ({
          id: item.id,
          eventId: event.id,
          name: item.name.trim(),
          price: Number(item.price),
        })),
      }),
    });
    if (saved) setDraft(null);
    report(saved, "保存しました");
  }

  return (
    <>
      <Link
        href="/register"
        onNavigate={(e) => {
          if (!draft) return;
          e.preventDefault();
          leaveDialogRef.current?.showModal();
        }}
        className="inline-flex h-11 items-center px-4 font-bold text-brand"
      >
        ‹ 企画を選ぶ
      </Link>
      <main className="space-y-2.5 px-3">
        <h1 className="px-1 text-2xl leading-snug font-bold">{event.name}　内容の変更</h1>
        <p className="rounded-xl bg-sun px-3 py-2 text-sm font-bold">
          お試し版です。変更はこの端末にだけ保存され、ほかの人の画面には出ません。
        </p>

        <Card title="今日の状態（押すとすぐ変わります）">
          <div className="flex items-center justify-between py-2">
            <p className="font-bold">開店の表示</p>
            {now !== null && <OpenBadge open={isEventOpen(event, edit, now)} />}
          </div>
          <div role="group" aria-label="開店の表示" className="grid grid-cols-3 gap-2">
            {statuses.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                disabled={now === null}
                aria-pressed={today.status === value}
                onClick={() => setToday({ status: value })}
                className={`h-13 rounded-xl border font-bold ${
                  today.status === value ? "border-brand bg-brand text-white" : "border-line bg-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {hasMenu && (
            <ul className="mt-3 divide-y divide-dotted divide-sub/60 border-t border-line">
              {menu.map((item) => {
                const soldOut = today.soldOutIds.includes(item.id);
                return (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0 break-words">{item.name}</span>
                    <button
                      type="button"
                      disabled={now === null}
                      aria-pressed={soldOut}
                      aria-label={`${item.name}を売り切れにする`}
                      onClick={() =>
                        setToday({
                          soldOutIds: soldOut
                            ? today.soldOutIds.filter((id) => id !== item.id)
                            : [...today.soldOutIds, item.id],
                        })
                      }
                      className={`h-11 w-28 shrink-0 rounded-xl border font-bold ${
                        soldOut ? "border-accent bg-accent text-white" : "border-line bg-white"
                      }`}
                    >
                      {soldOut ? "売り切れ" : "販売中"}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="py-2 text-[13px] text-sub">次の日になると、自動で元に戻ります。</p>
        </Card>

        <Card title="紹介文とメニュー（最後に「保存する」）">
          <label className="mt-2 block font-bold" htmlFor="description">
            紹介文
          </label>
          <textarea
            id="description"
            rows={3}
            maxLength={200}
            value={form.description}
            onChange={(e) => changeForm({ ...form, description: e.target.value })}
            className={`mt-1 w-full py-2 ${inputClass}`}
          />
          {hasMenu && (
            <>
              <p className="mt-2 font-bold">メニューと値段</p>
              <ul className="mt-1 space-y-2">
                {form.menu.map((item, i) => (
                  <li key={item.id} className="flex items-center gap-2">
                    <input
                      aria-label={`${i + 1}番目のメニュー名`}
                      placeholder="メニュー名"
                      maxLength={20}
                      value={item.name}
                      onChange={(e) => changeItem(item.id, { name: e.target.value })}
                      className={`h-12 min-w-0 flex-1 ${inputClass}`}
                    />
                    <input
                      aria-label={`${i + 1}番目の値段`}
                      placeholder="300"
                      inputMode="numeric"
                      maxLength={5}
                      value={item.price}
                      onChange={(e) => changeItem(item.id, { price: toDigits(e.target.value) })}
                      className={`h-12 w-20 text-right ${inputClass}`}
                    />
                    <span aria-hidden="true">円</span>
                    <button
                      type="button"
                      aria-label={`${item.name || `${i + 1}番目のメニュー`}を消す`}
                      onClick={() =>
                        changeForm({ ...form, menu: form.menu.filter(({ id }) => id !== item.id) })
                      }
                      className="size-11 shrink-0 rounded-lg border border-line text-xl font-bold text-accent active:bg-line"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() =>
                  changeForm({
                    ...form,
                    menu: [...form.menu, { id: `${event.id}-${Date.now()}`, name: "", price: "" }],
                  })
                }
                className="mt-2 h-12 w-full rounded-xl border border-dashed border-brand font-bold text-brand active:bg-line"
              >
                ＋ メニューを足す
              </button>
            </>
          )}
          <button
            type="button"
            onClick={saveForm}
            disabled={!draft}
            className="my-3 h-14 w-full rounded-xl bg-brand text-lg font-bold text-white active:opacity-80 disabled:opacity-35"
          >
            保存する
          </button>
        </Card>

        <div className="flex gap-2">
          <Link
            href={`/events/${event.id}`}
            className="flex h-12 flex-1 items-center justify-center rounded-xl border border-brand bg-white font-bold text-brand"
          >
            来場者の画面を見る
          </Link>
          <button
            type="button"
            disabled={!edit && !draft}
            onClick={() => {
              setDraft(null);
              report(resetEventEdit(event.id), "はじめの内容に戻しました");
            }}
            className="h-12 flex-1 rounded-xl border border-line bg-white font-bold text-accent disabled:opacity-35"
          >
            はじめの内容に戻す
          </button>
        </div>
      </main>

      <p
        role="status"
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-20 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-full px-5 py-3 text-center font-bold text-white ${
          message ? (message.error ? "bg-accent" : "bg-ink") : "hidden"
        }`}
      >
        {message?.text}
      </p>
      <LeaveDialog
        ref={leaveDialogRef}
        title="保存していない変更があります"
        stayLabel="変更を続ける"
        leaveLabel="保存しないで戻る"
        onLeave={() => {
          setDraft(null);
          setMessage(null);
          router.push("/register");
        }}
      />
    </>
  );
}

/** 全角の数字も受けつけて、数字だけにする */
function toDigits(text: string): string {
  return text.normalize("NFKC").replace(/[^0-9]/g, "");
}

/** 保存できない理由。なければ null */
function findProblem(form: Form): string | null {
  for (const item of form.menu) {
    if (item.name.trim() === "") return "メニュー名を入れてください";
    const price = Number(item.price);
    // 会計のお金のボタンが10円からなので、1円単位の値段は使えない
    if (price < 10 || price % 10 !== 0) {
      return `「${item.name.trim()}」の値段は10円単位で入れてください`;
    }
  }
  return null;
}
