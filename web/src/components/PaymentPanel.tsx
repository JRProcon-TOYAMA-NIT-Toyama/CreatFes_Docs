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
  onNext: () => void;
};

export function PaymentPanel({ total, received, onReceive, onClear, onNext }: Props) {
  const change = received - total;
  const short = received > 0 && change < 0;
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
      <p className="flex items-center justify-between px-1 py-1.5 font-bold short:py-0.5">
        受け取った金額
        <span className="text-2xl">{received.toLocaleString("ja-JP")}円</span>
      </p>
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
      <button
        type="button"
        onClick={onNext}
        className="mt-2 h-15 short:h-12 w-full rounded-xl bg-brand text-xl font-bold text-white active:opacity-80"
      >
        次のお客さん
      </button>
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
