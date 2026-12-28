import type { ReactNode } from "react";

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white px-4 pt-3 pb-2 shadow-[0_2px_0_var(--color-line)]">
      <h2 className="border-b border-line pb-2 font-bold text-brand">{title}</h2>
      {children}
    </section>
  );
}
