import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 pt-10">
      <h1 className="text-2xl font-bold">ページが見つかりません</h1>
      <p className="mt-3">URLがまちがっているか、企画がなくなった可能性があります。</p>
      <Link href="/" className="mt-4 inline-block py-2 font-bold text-brand underline">
        企画一覧を見る
      </Link>
    </main>
  );
}
