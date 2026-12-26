import type { MenuItem } from "@/lib/types";

type Props = {
  item: MenuItem;
  count: number;
  large: boolean;
  soldOut: boolean;
  onAdd: () => void;
  onRemove: () => void;
};

export function MenuButton({ item, count, large, soldOut, onAdd, onRemove }: Props) {
  const picked = count > 0;
  const price = soldOut ? (
    <span className="font-bold text-accent">売り切れ</span>
  ) : (
    <span>{item.price.toLocaleString("ja-JP")}円</span>
  );
  const quantity = (
    <span className={`shrink-0 font-bold ${picked ? "text-brand" : "text-sub"}`}>
      <span className={large ? "text-4xl" : "text-3xl"}>{count}</span>
      <span className="ml-0.5 text-sm">個</span>
    </span>
  );

  return (
    <div
      className={`flex h-full overflow-hidden rounded-xl border-2 ${
        picked ? "border-brand bg-[#e3ebfa]" : "border-line bg-white"
      }`}
    >
      <button
        type="button"
        onClick={onAdd}
        disabled={soldOut}
        className={`flex min-w-0 flex-1 text-left active:bg-brand/15 disabled:bg-line/50 disabled:text-sub ${
          large ? "items-center justify-between px-4" : "flex-col justify-center px-2.5"
        }`}
      >
        {large ? (
          <>
            <span className="min-w-0">
              <span className="block text-xl leading-tight font-bold">{item.name}</span>
              {price}
            </span>
            {quantity}
          </>
        ) : (
          <>
            <span className="text-[15px] leading-tight font-bold">{item.name}</span>
            <span className="flex w-full items-baseline justify-between text-[13px]">
              {price}
              {quantity}
            </span>
          </>
        )}
      </button>
      <button
        type="button"
        onClick={onRemove}
        disabled={!picked}
        aria-label={`${item.name}を1個減らす`}
        className={`shrink-0 border-l text-3xl font-bold active:bg-brand/15 ${
          large ? "w-16" : "w-12"
        } ${picked ? "border-brand/40 text-brand" : "border-line text-line"}`}
      >
        −
      </button>
    </div>
  );
}
