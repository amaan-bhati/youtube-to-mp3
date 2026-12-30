"use client";

import { useState } from "react";
import type { VideoInfo } from "@/app/api/info/route";

type State = "idle" | "converting" | "done" | "error";

function formatMb(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function ResultCard({ info }: { info: VideoInfo }) {
  const [state, setState] = useState<State>("idle");
  const [bytes, setBytes] = useState(0);

  async function download() {
    setState("converting");
    setBytes(0);
    try {
      const qs = new URLSearchParams({ url: info.id, title: info.title });
      const res = await fetch(`/api/download?${qs}`);
      if (!res.ok || !res.body) throw new Error();

      const reader = res.body.getReader();
      const chunks: Uint8Array<ArrayBuffer>[] = [];
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        total += value.length;
        setBytes(total);
      }

      const blob = new Blob(chunks, { type: "audio/mpeg" });
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = `${info.title.replace(/[\\/:*?"<>|]/g, "").trim() || "audio"}.mp3`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 10_000);
      setState("done");
    } catch {
      setState("error");
    }
  }

  return (
    <article className="mt-8 flex flex-col gap-4 sm:flex-row">
      {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, no optimizer needed */}
      <img
        src={info.thumbnail}
        alt=""
        className="aspect-video w-full rounded-xl object-cover sm:w-64"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="line-clamp-2 text-lg font-medium leading-snug">{info.title}</h2>
        {info.channel && <p className="mt-1 text-sm text-yt-muted">{info.channel}</p>}

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={download}
            disabled={state === "converting"}
            className="flex h-9 items-center gap-2 rounded-full bg-yt-text px-4 text-sm font-medium text-yt-bg hover:bg-[#d9d9d9] disabled:opacity-70"
          >
            {state === "converting" ? (
              <span className="size-4 animate-spin rounded-full border-2 border-yt-bg border-t-transparent" />
            ) : (
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                <path d="M17 18v1H6v-1h11zm-.5-6.6-.7-.7-3.8 3.7V4h-1v10.4l-3.8-3.8-.7.7 5 5 5-4.9z" />
              </svg>
            )}
            {state === "converting" ? "Converting" : "Download MP3"}
          </button>
          <span className="text-sm text-yt-muted" aria-live="polite">
            {state === "converting" && (bytes ? formatMb(bytes) : "Starting...")}
            {state === "done" && `Saved ${formatMb(bytes)}`}
            {state === "error" && <span className="text-yt-red">Conversion failed. Try again.</span>}
          </span>
        </div>
      </div>
    </article>
  );
}
