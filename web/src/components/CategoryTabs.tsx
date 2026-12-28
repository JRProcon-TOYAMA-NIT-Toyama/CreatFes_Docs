import type { EventCategory } from "@/lib/types";

export type CategoryFilter = "all" | EventCategory;

const filters: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "shop", label: "出店" },
  { value: "class", label: "クラス" },
  { value: "club", label: "部活" },
  { value: "stage", label: "ステージ" },
];

type Props = {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
};

export function CategoryTabs({ value, onChange }: Props) {
  return (
    <div role="group" aria-label="種別で絞り込む" className="flex gap-1.5 max-[359px]:gap-1">
      {filters.map((filter) => {
        const selected = filter.value === value;
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(filter.value)}
            className={`h-11 grow rounded-full border px-2 text-sm font-bold whitespace-nowrap transition-colors duration-250 ease-out motion-reduce:transition-none max-[359px]:px-1 max-[359px]:text-[13px] ${
              selected ? "border-brand bg-brand text-white" : "border-line bg-white"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
