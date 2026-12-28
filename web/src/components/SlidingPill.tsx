type Props = {
  /** 選択中のタブが左から何番目か（0から） */
  index: number;
  as?: "span" | "li";
};

/**
 * 選択中のタブの後ろに敷く青い丸。1つだけ置いて、選んだタブまで横にすべらせる。
 * 親は、同じ幅の列が gap-1 で並ぶ grid にして relative を付ける。
 */
export function SlidingPill({ index, as: Tag = "span" }: Props) {
  return (
    <Tag
      aria-hidden="true"
      // いつも1列目に置き、「自分の幅＋すき間」の index 倍だけ右へ動かす
      className="absolute inset-0 col-[1/2] row-[1/2] rounded-full bg-brand transition-transform duration-250 ease-out motion-reduce:transition-none"
      style={{ transform: `translateX(calc(${index} * (100% + 0.25rem)))` }}
    />
  );
}
