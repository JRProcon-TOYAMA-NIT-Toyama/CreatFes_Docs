"use client";

import { OpenBadge } from "./OpenBadge";
import { isOpen } from "@/lib/format";
import type { TimeRange } from "@/lib/types";
import { useNow } from "@/lib/useNow";

/** 今の時刻から OPEN/CLOSE を出す */
export function EventStatus({ openHours }: { openHours: TimeRange[] }) {
  const now = useNow();
  return now === null ? null : <OpenBadge open={isOpen(openHours, now)} />;
}
