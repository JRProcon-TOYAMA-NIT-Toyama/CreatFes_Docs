export function OpenBadge({ open }: { open: boolean }) {
  return (
    <span
      className={`flex items-center gap-1 text-xs font-bold ${open ? "text-open" : "text-sub"}`}
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full border-[1.5px] border-current ${open ? "bg-current" : ""}`}
      />
      {open ? "OPEN" : "CLOSE"}
    </span>
  );
}
