"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { placeIdFromQr } from "@/lib/qr";

const SCAN_INTERVAL = 200; // 1秒に5回
const MAX_SIZE = 640; // 読み取りを軽くするため、映像をこの大きさまで縮める

type Props = {
  placeIds: string[];
  onRead: (placeId: string) => void;
  onClose: () => void;
};

/** カメラで教室のQRコードを読み取る全画面。表示している間だけカメラを使う */
export function QrScanner({ placeIds, onRead, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [unknownQr, setUnknownQr] = useState(false);

  /** 登録されている教室のQRコードなら true */
  const handleText = useEffectEvent((text: string) => {
    const placeId = placeIdFromQr(text);
    if (placeId === null || !placeIds.includes(placeId)) {
      setUnknownQr(true);
      return false;
    }
    onRead(placeId);
    return true;
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog || !video) return;

    let stopped = false;
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function stop() {
      stopped = true;
      clearTimeout(timer);
      stream?.getTracks().forEach((track) => track.stop());
    }

    async function start(video: HTMLVideoElement) {
      try {
        // https でないページでは、ブラウザがカメラの機能ごと隠す
        if (!navigator.mediaDevices) {
          setError("このページではカメラを使えません。https で始まるURLで開いてください。");
          return;
        }
        const camera = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        stream = camera;
        // カメラの許可を待っている間に閉じられた
        if (stopped) {
          stop();
          return;
        }
        video.srcObject = camera;
        const [{ default: jsQR }] = await Promise.all([import("jsqr"), video.play()]);

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("canvas is not available");

        const scan = () => {
          if (stopped) return;
          if (video.videoWidth > 0) {
            const scale = Math.min(1, MAX_SIZE / Math.max(video.videoWidth, video.videoHeight));
            canvas.width = Math.round(video.videoWidth * scale);
            canvas.height = Math.round(video.videoHeight * scale);
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const image = context.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(image.data, image.width, image.height);
            if (code?.data && handleText(code.data)) {
              stop();
              return;
            }
          }
          timer = setTimeout(scan, SCAN_INTERVAL);
        };
        scan();
      } catch (cause) {
        if (stopped) return;
        stop();
        setError(cameraErrorMessage(cause));
      }
    }

    dialog.showModal();
    start(video);

    return () => {
      stop();
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="QRコードの読み取り"
      onCancel={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-ink text-white"
    >
      <video
        ref={videoRef}
        playsInline
        muted
        className={`absolute inset-0 size-full object-cover ${error ? "hidden" : ""}`}
      />

      <div className="relative flex h-full flex-col items-center justify-center gap-6 px-4">
        {error ? (
          <p role="alert" className="max-w-xs text-center font-bold">
            {error}
          </p>
        ) : (
          <>
            {/* 枠の外側を大きな影で暗くする */}
            <div className="aspect-square w-3/5 max-w-64 rounded-3xl border-4 border-white shadow-[0_0_0_100vmax_rgb(20_33_61/0.55)]" />
            <p role="status" className="relative text-center font-bold">
              {unknownQr
                ? "この教室のQRコードではありません"
                : "教室のQRコードを枠に入れてください"}
            </p>
          </>
        )}
        <button
          type="button"
          onClick={onClose}
          className="relative h-12 rounded-full bg-white px-8 font-bold text-brand"
        >
          閉じる
        </button>
      </div>
    </dialog>
  );
}

function cameraErrorMessage(cause: unknown): string {
  const name = cause instanceof DOMException ? cause.name : "";
  if (name === "NotAllowedError") {
    return "カメラの使用が許可されていません。ブラウザの設定でカメラを許可してから、もう一度開いてください。";
  }
  if (name === "NotFoundError" || name === "OverconstrainedError") {
    return "カメラが見つかりませんでした。";
  }
  if (name === "NotReadableError") {
    return "カメラを使えませんでした。ほかのアプリがカメラを使っていたら閉じてください。";
  }
  return "QRコードの読み取りを始められませんでした。もう一度開いてください。";
}
