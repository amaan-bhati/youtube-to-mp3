import type { VideoInfo } from "@/app/api/info/route";

export default function ResultCard({ info }: { info: VideoInfo }) {
  return <div className="mt-8 text-sm text-yt-muted">{info.title}</div>;
}
