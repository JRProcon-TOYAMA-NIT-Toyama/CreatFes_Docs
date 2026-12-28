import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { BottomNav } from "@/components/BottomNav";
import { school } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrestFes",
  description: `${school.festivalName}のガイドアプリ`,
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: school.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className="antialiased"
      style={{ "--brand": school.themeColor } as CSSProperties}
    >
      <body className="font-sans">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
