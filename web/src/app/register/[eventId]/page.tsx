import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Register } from "@/components/Register";
import { findEvent, menuItems, menuOf } from "@/lib/data";

// 係にだけURLを教える画面なので、検索結果に出さない
export const metadata: Metadata = {
  title: "会計 | CrestFes",
  robots: { index: false },
};

export function generateStaticParams() {
  return [...new Set(menuItems.map((item) => item.eventId))].map((eventId) => ({ eventId }));
}

export default function RegisterPage({ params }: PageProps<"/register/[eventId]">) {
  return (
    <Suspense fallback={null}>
      {params.then(({ eventId }) => (
        <RegisterFor eventId={eventId} />
      ))}
    </Suspense>
  );
}

function RegisterFor({ eventId }: { eventId: string }) {
  const event = findEvent(eventId);
  const menu = menuOf(eventId);
  if (!event || menu.length === 0) notFound();

  return <Register eventId={eventId} shopName={event.name} menu={menu} />;
}
