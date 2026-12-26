const moneyButtons = [
  { yen: 10000, label: "1万" },
  { yen: 5000, label: "5千" },
  { yen: 1000, label: "千円" },
  { yen: 500, label: "500" },
  { yen: 100, label: "100" },
  { yen: 50, label: "50" },
  { yen: 10, label: "10" },
];

type Props = {
  total: number;
  received: number;
  onReceive: (yen: number) => void;
  onClear: () => void;
  onExact: () => void;
  onNext: () => void;
  /** 戻せる会計がないときは undefined */
  onUndo?: () => void;
  /** 注文をやめる。何も入力していないときは undefined */
  onCancel?: () => void;
};

export function PaymentPanel({
  total,
  received,
  onReceive,
  onClear,
  onExact,
  onNext,
  onUndo,
  onCancel,
}: Props) {
  const change = received - total;
  const short = received > 0 && change < 0;
  // 注文があって、お金が足りているときだけ会計を終えられる
  const canFinish = total > 0 && change >= 0;
  const keyClass = "h-13 short:h-11 rounded-xl border border-line bg-white text-lg font-bold active:bg-line";

  return (
    <section aria-label="支払い" className="pt-2">
      <div className="grid grid-cols-2 gap-2">
        <Amount label="合計" value={total.toLocaleString("ja-JP")} className="bg-ink text-white" />
        <Amount
          label={short ? "あと" : "お釣り"}
          // お金を受け取るまでは、お釣りを出さない
          value={received === 0 ? "—" : Math.abs(change).toLocaleString("ja-JP")}
          className={short ? "bg-accent text-white" : "bg-sun"}
        />
      </div>
      <div className="flex items-center gap-2 px-1 py-1 font-bold short:py-0.5">
        <p className="leading-tight">受け取った金額</p>
        <button
          type="button"
          onClick={onExact}
          disabled={total === 0}
          className="h-11 shrink-0 rounded-xl border border-brand bg-white px-3 text-brand active:bg-line disabled:opacity-35"
        >
          ちょうど
        </button>
        <p className="ml-auto text-2xl whitespace-nowrap">{received.toLocaleString("ja-JP")}円</p>
      </div>
      <div className="grid grid-cols-4 gap-2 short:gap-1.5">
        {moneyButtons.map(({ yen, label }) => (
          <button key={yen} type="button" onClick={() => onReceive(yen)} className={keyClass}>
            {label}
          </button>
        ))}
        <button type="button" onClick={onClear} className={`${keyClass} text-accent`}>
          消す
        </button>
      </div>
      <div className="mt-2 flex h-15 gap-2 short:h-12 short:gap-1.5">
        <button
          type="button"
          // 入力中は「やめる」、空のときは直前の会計を「元に戻す」
          onClick={onCancel ?? onUndo}
          disabled={!onCancel && !onUndo}
          className={`w-24 shrink-0 rounded-xl border bg-white font-bold active:bg-line disabled:opacity-35 ${
            onCancel ? "border-accent text-accent" : "border-brand text-brand"
          }`}
        >
          {onCancel ? "注文を消す" : "元に戻す"}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canFinish}
          className="flex-1 rounded-xl bg-brand text-xl font-bold text-white active:opacity-80 disabled:bg-sub/50"
        >
          次のお客さん
          {total > 0 && change < 0 && (
            <span className="block text-xs">あと{(-change).toLocaleString("ja-JP")}円必要です</span>
          )}
        </button>
      </div>
    </section>
  );
}

function Amount({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div className={`rounded-xl px-3 py-1.5 short:py-1 ${className}`}>
      <p className="text-sm font-bold">{label}</p>
      <p className="text-right text-[2.5rem] leading-none font-bold whitespace-nowrap short:text-[2rem]">
        {value}
        <span className="text-xl">円</span>
      </p>
    </div>
  );
}
