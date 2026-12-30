import { NextResponse } from "next/server";
import { parseVideoId, watchUrl } from "@/lib/youtube";

export type VideoInfo = {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
};

export async function GET(request: Request) {
  const input = new URL(request.url).searchParams.get("url") ?? "";
  const id = parseVideoId(input);
  if (!id) {
    return NextResponse.json(
      { error: "That doesn't look like a YouTube video link." },
      { status: 400 },
    );
  }

  const oembed = new URL("https://www.youtube.com/oembed");
  oembed.searchParams.set("url", watchUrl(id));
  oembed.searchParams.set("format", "json");

  const res = await fetch(oembed, { signal: AbortSignal.timeout(8000) }).catch(() => null);
  if (!res || !res.ok) {
    return NextResponse.json(
      { error: "Couldn't find that video. It may be private or removed." },
      { status: 404 },
    );
  }

  const data = (await res.json()) as { title?: string; author_name?: string };
  const info: VideoInfo = {
    id,
    title: data.title ?? "Untitled video",
    channel: data.author_name ?? "",
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
  return NextResponse.json(info);
}
