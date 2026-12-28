import type { RefObject } from "react";

type Props = {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  stayLabel: string;
  leaveLabel: string;
  onLeave: () => void;
};

/** 入力の途中で離れようとしたときの確認 */
export function LeaveDialog({ ref, title, stayLabel, leaveLabel, onLeave }: Props) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="leave-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-5 text-ink backdrop:bg-ink/60"
    >
      <h2 id="leave-title" className="text-center text-lg font-bold">
        {title}
      </h2>
      <button
        type="button"
        onClick={() => ref.current?.close()}
        className="mt-4 h-13 w-full rounded-xl bg-brand text-lg font-bold text-white active:opacity-80"
      >
        {stayLabel}
      </button>
      <button
        type="button"
        onClick={() => {
          ref.current?.close();
          onLeave();
        }}
        className="mt-2 h-13 w-full rounded-xl border border-line bg-white font-bold text-accent active:bg-line"
      >
        {leaveLabel}
      </button>
    </dialog>
  );
}
