import Link from "next/link";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/ComingSoon";
import { Header } from "@/components/Header";
import { events } from "@/lib/data";

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

// 仮の詳細ページ。営業時間・メニュー・場所はこのあと作る。
export default async function EventPage({ params }: PageProps<"/events/[id]">) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <>
      <Header />
      <Link href="/" className="inline-block px-4 py-2 font-bold text-brand">
        ‹ 企画一覧に戻る
      </Link>
      <ComingSoon title={event.name} />
    </>
  );
}
