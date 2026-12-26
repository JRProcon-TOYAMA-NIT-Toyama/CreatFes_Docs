import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventEditor } from "@/components/EventEditor";
import { Screen } from "@/components/Screen";
import { events, findEvent, menuOf } from "@/lib/data";

// 係だけが使う画面なので、検索結果に出さない
export const metadata: Metadata = {
  title: "内容の変更（係用） | CrestFes",
  robots: { index: false },
};

export function generateStaticParams() {
  return events.map((event) => ({ eventId: event.id }));
}

export default function EditPage({ params }: PageProps<"/register/[eventId]/edit">) {
  return (
    <Screen>
      <Suspense fallback={null}>
        {params.then(({ eventId }) => (
          <EditorFor eventId={eventId} />
        ))}
      </Suspense>
    </Screen>
  );
}

function EditorFor({ eventId }: { eventId: string }) {
  const event = findEvent(eventId);
  if (!event) notFound();

  return <EventEditor event={event} menu={menuOf(eventId)} />;
}
