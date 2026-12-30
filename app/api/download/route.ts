import { spawn } from "node:child_process";
import { parseVideoId, safeFileName, watchUrl } from "@/lib/youtube";

export const maxDuration = 300;

const MAX_SECONDS = 2 * 60 * 60;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const id = parseVideoId(params.get("url") ?? "");
  if (!id) return new Response("Not a YouTube video link.", { status: 400 });
  const fileName = safeFileName(params.get("title") ?? id);

  // No shell: arguments go straight to the binaries, and the URL is rebuilt from the id.
  const ytdlp = spawn(
    "yt-dlp",
    [
      "--no-playlist",
      "--quiet",
      "--no-warnings",
      "--match-filter",
      `duration < ${MAX_SECONDS}`,
      "-f",
      "bestaudio",
      "-o",
      "-",
      watchUrl(id),
    ],
    { stdio: ["ignore", "pipe", "ignore"] },
  );
  const ffmpeg = spawn(
    "ffmpeg",
    ["-loglevel", "error", "-i", "pipe:0", "-vn", "-codec:a", "libmp3lame", "-q:a", "2", "-f", "mp3", "pipe:1"],
    { stdio: ["pipe", "pipe", "ignore"] },
  );
  ytdlp.stdout.pipe(ffmpeg.stdin);
  ffmpeg.stdin.on("error", () => {});

  const stop = () => {
    ytdlp.kill("SIGKILL");
    ffmpeg.kill("SIGKILL");
  };
  request.signal.addEventListener("abort", stop);

  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      let sent = false;
      ffmpeg.stdout.on("data", (chunk: Buffer) => {
        sent = true;
        controller.enqueue(new Uint8Array(chunk));
      });
      ffmpeg.on("close", (code) => {
        request.signal.removeEventListener("abort", stop);
        if (code === 0 && sent) controller.close();
        else controller.error(new Error("conversion failed"));
      });
      ytdlp.on("error", (err) => controller.error(err));
      ffmpeg.on("error", (err) => controller.error(err));
    },
    cancel: stop,
  });

  return new Response(body, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Disposition": `attachment; filename="${fileName.replace(/[^\x20-\x7e]/g, "_")}"; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      "Cache-Control": "no-store",
    },
  });
}
