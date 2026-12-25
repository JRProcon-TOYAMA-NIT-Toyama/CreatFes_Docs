/**
 * 教室のQRコード（https://…/?here=場所ID）から場所IDを取り出す。
 * 知らないQRコードのサイトを開かないように、URLへは移動せず here の値だけを使う。
 */
export function placeIdFromQr(text: string): string | null {
  try {
    return new URL(text).searchParams.get("here");
  } catch {
    return null; // URLではないQRコード
  }
}
