"use client";

import { useEventEdit } from "@/lib/eventEdits";
import type { FestivalEvent } from "@/lib/types";

export function EventDescription({ event }: { event: FestivalEvent }) {
  const edit = useEventEdit(event.id);
  return (
    <p className="mt-3 break-words whitespace-pre-line">{edit?.description ?? event.description}</p>
  );
}
