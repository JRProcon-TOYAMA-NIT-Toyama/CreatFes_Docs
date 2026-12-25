import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/Card";
import { EventStatus } from "@/components/EventStatus";
import { EventIllustration } from "@/components/illustrations";
import { Screen } from "@/components/Screen";
import { events, findEvent, findPlace, menuOf, school } from "@/lib/data";
import { formatDay, formatRange, hoursOn, placeLabel } from "@/lib/format";
import { categoryLabels } from "@/lib/types";

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export default function EventPage({ params }: PageProps<"/events/[id]">) {
  return (
    <Screen>
      <Link href="/" className="inline-flex h-11 items-center px-4 font-bold text-brand">
        ‹ 企画一覧に戻る
      </Link>
      <Suspense fallback={null}>
        {params.then(({ id }) => (
          <EventDetail id={id} />
        ))}
      </Suspense>
    </Screen>
  );
}

function EventDetail({ id }: { id: string }) {
  const event = findEvent(id);
  if (!event) notFound();

  const place = findPlace(event.placeId);
  const menu = menuOf(event.id);

  return (
    <main className="space-y-2.5 px-3">
      <section className="rounded-2xl border border-line bg-white p-4 shadow-[0_2px_0_var(--color-line)]">
        <div className="flex items-center gap-4">
          <EventIllustration event={event} className="size-24 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-brand">{categoryLabels[event.category]}</span>
              <EventStatus openHours={event.openHours} />
            </div>
            <h1 className="mt-1 text-2xl leading-snug font-bold">{event.name}</h1>
          </div>
        </div>
        <p className="mt-3">{event.description}</p>
      </section>

      <Card title="営業時間">
        <dl className="divide-y divide-dotted divide-sub/60">
          {school.dates.map((date) => {
            const hours = hoursOn(event.openHours, date);
            return (
              <div key={date} className="flex justify-between py-2">
                <dt>{formatDay(date)}</dt>
                <dd className="text-right font-bold">
                  {hours.length === 0
                    ? "お休み"
                    : hours.map((range) => <p key={range.startsAt}>{formatRange(range)}</p>)}
                </dd>
              </div>
            );
          })}
        </dl>
      </Card>

      {menu.length > 0 && (
        <Card title="メニュー">
          <dl className="divide-y divide-dotted divide-sub/60">
            {menu.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 py-2">
                <dt>{item.name}</dt>
                <dd className="font-bold whitespace-nowrap">{item.price.toLocaleString("ja-JP")}円</dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      {event.category === "stage" && (
        <Card title="出演">
          <Link href="/timetable" className="flex h-11 items-center font-bold text-brand underline">
            タイムテーブルを見る
          </Link>
        </Card>
      )}

      <Card title="場所">
        <p className="py-2">{placeLabel(place)}</p>
        {place && (
          <Link
            href={`/map?event=${event.id}`}
            className="mb-2 flex h-12 items-center justify-center rounded-xl bg-brand font-bold text-white"
          >
            マップで見る
          </Link>
        )}
      </Card>
    </main>
  );
}
