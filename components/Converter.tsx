"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoInfo } from "@/app/api/info/route";
import ResultCard from "@/components/ResultCard";

export default function Converter() {
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState<VideoInfo | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Like YouTube: "/" jumps to the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function lookUp(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setInfo(null);
    try {
      const res = await fetch(`/api/info?url=${encodeURIComponent(url.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[640px]">
      <form onSubmit={lookUp} className="flex w-full items-center" role="search">
        <div className="flex h-12 flex-1 items-center rounded-l-full border border-yt-border bg-yt-field pl-5 pr-2 focus-within:border-yt-blue">
          <svg viewBox="0 0 24 24" className="mr-3 size-5 shrink-0 fill-yt-muted" aria-hidden>
            <path d="M17.7 15.3A6.5 6.5 0 1 0 15.3 17.7l4.6 4.6 1.4-1.4-4.6-4.6zM11 16a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
          </svg>
          <input
            ref={inputRef}
            autoFocus
            type="text"
            inputMode="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste the YouTube video URL"
            aria-label="YouTube video URL"
            className="h-full w-full bg-transparent text-base text-yt-text outline-none placeholder:text-yt-muted"
          />
          {url && (
            <button
              type="button"
              aria-label="Clear"
              onClick={() => {
                setUrl("");
                setInfo(null);
                setError("");
                inputRef.current?.focus();
              }}
              className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-yt-hover"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                <path d="m12.7 12 6.15-6.15-.7-.7L12 11.29 5.85 5.15l-.7.7L11.29 12l-6.14 6.15.7.7L12 12.71l6.15 6.14.7-.7z" />
              </svg>
            </button>
          )}
        </div>
        <button
          type="submit"
          aria-label="Convert"
          disabled={loading}
          className="grid h-12 w-16 place-items-center rounded-r-full border border-l-0 border-yt-border bg-yt-raised hover:bg-yt-hover disabled:opacity-60"
        >
          {loading ? (
            <span className="size-5 animate-spin rounded-full border-2 border-yt-muted border-t-transparent" />
          ) : (
            <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
              <path d="M17 18v1H6v-1h11zm-.5-6.6-.7-.7-3.8 3.7V4h-1v10.4l-3.8-3.8-.7.7 5 5 5-4.9z" />
            </svg>
          )}
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-yt-muted">
        Press <kbd className="rounded bg-yt-raised px-1.5 py-0.5 font-sans">Enter</kbd> to convert.
        Works with youtube.com, youtu.be and Shorts links.
      </p>

      {error && (
        <p role="alert" className="mt-6 text-center text-sm text-yt-red">
          {error}
        </p>
      )}
      {info && <ResultCard info={info} />}
    </div>
  );
}
