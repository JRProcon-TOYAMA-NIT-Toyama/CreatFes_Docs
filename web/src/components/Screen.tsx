import type { ReactNode } from "react";
import { Header } from "./Header";

/** 来場者向けの画面の共通の枠。下に浮いているメニューに隠れないように余白を空ける */
export function Screen({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-md pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
      <Header />
      <div className="page-fade">{children}</div>
    </div>
  );
}
