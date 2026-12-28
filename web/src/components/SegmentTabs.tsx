import { SlidingPill } from "./SlidingPill";

type Props = {
  label: string;
  tabs: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

/** 日や階を切り替える、横いっぱいのボタン */
export function SegmentTabs({ label, tabs, value, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className="relative grid auto-cols-fr grid-flow-col gap-1 rounded-full border border-line bg-white p-1"
    >
      <SlidingPill index={tabs.findIndex((tab) => tab.value === value)} />
      {tabs.map((tab) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(tab.value)}
            className={`relative h-11 min-w-0 rounded-full px-2 text-sm font-bold transition-colors duration-250 ease-out motion-reduce:transition-none ${
              selected ? "text-white" : ""
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
