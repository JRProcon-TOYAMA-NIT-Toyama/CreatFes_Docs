type Props = {
  label: string;
  tabs: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

/** 日や階を切り替える、横いっぱいのボタン */
export function SegmentTabs({ label, tabs, value, onChange }: Props) {
  return (
    <div role="group" aria-label={label} className="flex gap-1.5">
      {tabs.map((tab) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(tab.value)}
            className={`h-11 min-w-0 flex-1 rounded-full border px-2 text-sm font-bold ${
              selected ? "border-brand bg-brand text-white" : "border-line bg-white"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
