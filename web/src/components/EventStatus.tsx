"use client";

import { OpenBadge } from "./OpenBadge";
import { isEventOpen, useEventEdit } from "@/lib/eventEdits";
import type { FestivalEvent } from "@/lib/types";
import { useNow } from "@/lib/useNow";

/** 今の時刻と係の変更から OPEN/CLOSE を出す */
export function EventStatus({ event }: { event: FestivalEvent }) {
  const now = useNow();
  const edit = useEventEdit(event.id);
  return now === null ? null : <OpenBadge open={isEventOpen(event, edit, now)} />;
}
