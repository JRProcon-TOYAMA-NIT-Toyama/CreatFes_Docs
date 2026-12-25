import type { ReactNode } from "react";
import type { EventCategory, FestivalEvent, IllustrationName } from "@/lib/types";

const line = {
  stroke: "var(--color-brand)",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
} as const;

const red = "var(--color-accent)";
const sun = "var(--color-sun)";

const drawings: Record<IllustrationName, ReactNode> = {
  stall: (
    <>
      <path d="M16 40h64v40H16z" fill="#fff" />
      <path d="M14 18h68l6 18H8z" fill={sun} />
      <path d="M31 18h17v18H27zM65 18h17l6 18H69z" fill={red} stroke="none" />
      <path d="M8 36c0 12 20 12 20 0 0 12 20 12 20 0 0 12 20 12 20 0 0 12 20 12 20 0M16 47v35M80 47v35M10 60h76v9H10zM10 82h76" />
    </>
  ),
  yakisoba: (
    <>
      <path d="M12 52c4-16 18-20 34-20s32 6 36 20z" fill={sun} />
      <path d="M20 50c2-10 14-14 22-8s-4 12-9 6 8-16 20-12 14 12 6 14M56 50c2-8 12-10 18-4" />
      <path d="M32 26c-7-6 5-9-1-16M47 24c-7-6 5-9-1-16M56 44l28-32M64 46l28-26" stroke={red} />
      <path d="M6 52h84c-3 18-14 28-26 30H32C20 80 9 70 6 52z" fill="#fff" />
      <path d="M22 62l8 12M38 64l5 12M58 64l-4 12M74 62l-8 12" />
    </>
  ),
  crepe: (
    <>
      <path d="M20 34c-4-10 6-18 14-14 4-10 20-10 24 0 10-4 20 4 16 14z" fill={sun} />
      <path d="M26 24c8-4 14 2 14 10l-8 6zM68 24c-8-4-14 2-14 10l8 6z" fill={red} />
      <path d="M14 34c12 8 54 8 66 0L48 90z" fill="#fff" />
      <path d="M14 34l46 34M80 34L40 74M30 58l22-16" />
    </>
  ),
  quiz: (
    <>
      <path d="M22 14l44-6 8 56-44 6z" fill={sun} stroke="none" />
      <path d="M10 20l48-4 5 62-48 5z" fill="#fff" />
      <path d="M20 32l26-2M21 44l12-1M22 56l8-1M23 68l14-1" />
      <circle cx="55" cy="50" r="19" fill="#fff" />
      <path d="M69 64l18 18" strokeWidth="8" />
      <path d="M49 45c0-9 13-8 12 0-1 5-6 4-6 10M55 61v1" stroke={red} strokeWidth="4" />
    </>
  ),
  robot: (
    <>
      <path d="M20 78l54 6v8l-60-6z" fill={sun} />
      <path d="M46 26l1-10" />
      <circle cx="48" cy="11" r="5" fill={red} />
      <path d="M18 24l60 6-5 52-60-6z" fill="#fff" />
      <path d="M15 44l-8-1-2 18 8 1M77 48l8 1-2 18-8-1" fill="#fff" />
      <circle cx="34" cy="43" r="7" fill={sun} />
      <circle cx="60" cy="46" r="7" fill={sun} />
      <path d="M34 43h.1M60 46h.1" strokeWidth="5" />
      <path d="M28 62l34 4M35 59v8M43 60v8M51 61v8" />
    </>
  ),
  mic: (
    <>
      <circle cx="54" cy="36" r="28" fill={sun} stroke="none" />
      <path d="M36 38L14 78l8 7 34-31z" fill="#fff" />
      <circle cx="50" cy="32" r="18" fill="#fff" />
      <path d="M37 20l26 25M47 14l20 22M34 32l16 18M64 20L36 44" strokeWidth="2" />
      <path d="M22 85c14 8 30-10 54-4" />
      <path d="M20 22l-7-4M76 12l5-7M80 28l9-2M74 68V50l12-3v16" stroke={red} />
      <path d="M71 68h.1M83 63h.1" stroke={red} strokeWidth="8" />
    </>
  ),
  board: (
    <>
      <path d="M12 18h72v46H12z" fill={sun} />
      <path d="M19 25h58v32H19z" fill="#fff" />
      <path d="M28 36h24M28 46h36M30 64l-8 22M66 64l8 22M48 64v14" />
      <path d="M62 33l6 6M68 33l-6 6" stroke={red} />
    </>
  ),
  flag: (
    <>
      <path d="M22 10v78M12 88h20" />
      <path d="M22 14c18-10 34 10 56 0v36c-22 10-38-10-56 0z" fill={sun} />
      <path d="M50 22l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill={red} stroke="none" />
    </>
  ),
};

/** illustration を書いていない企画は、種別ごとの絵を出す */
const categoryDefaults: Record<EventCategory, IllustrationName> = {
  shop: "stall",
  class: "board",
  club: "flag",
  stage: "mic",
};

export function EventIllustration({
  event,
  className,
}: {
  event: FestivalEvent;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" {...line}>
      {drawings[event.illustration ?? categoryDefaults[event.category]]}
    </svg>
  );
}

/** 企画一覧の見出しの横に置く校舎の絵 */
export function SchoolArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 80" className={className} aria-hidden="true" {...line} strokeWidth="2">
      <circle cx="124" cy="38" r="28" fill={sun} stroke="none" />
      <path d="M2 6c22 18 48 18 74 2" />
      <path d="M8 12l12 7-9 8z" fill={red} stroke="none" />
      <path d="M27 20l13 2-7 11z" fill={sun} stroke="none" />
      <path d="M46 21l13-3-4 12z" fill="var(--color-brand)" stroke="none" />
      <path d="M28 46h42v32H28zM106 46h42v32h-42z" fill="#fff" />
      <path d="M24 41l46-6v11H24zM106 35l46 6v5h-46z" fill="var(--color-brand)" />
      <path d="M70 34l18-15 18 15v44H70z" fill="#fff" />
      <path d="M64 38l24-20 24 20M88 18V3" />
      <path d="M88 3l16 5-16 5z" fill={red} stroke="none" />
      <circle cx="88" cy="38" r="7" />
      <path d="M88 34v4l3 2M80 78V58h16v20M88 58v20" />
      <path
        d="M36 54v5M47 54v5M58 54v5M36 67v5M47 67v5M58 67v5M117 54v5M128 54v5M139 54v5M117 67v5M128 67v5M139 67v5"
        strokeWidth="5"
        strokeLinecap="butt"
      />
      <path d="M8 78h156M155 24l8-4M150 12l5-8M12 56v10M7 61h10" />
    </svg>
  );
}
