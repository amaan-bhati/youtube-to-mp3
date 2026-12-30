# youtube-to-mp3

Free YouTube to MP3 converter. No sign in, no sign up, no credit card.

Two ways to use it:

- **Web app**: a YouTube dark mode look-alike. Paste a link in the box in the middle of the screen, press Enter, click **Download MP3**.
- **CLI** (`yt2mp3`): paste a link in your terminal, press Enter, and the MP3 lands in `~/Downloads`. The saved path is a clickable link (Cmd+click to open).

Both use [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [ffmpeg](https://ffmpeg.org) under the hood.

## CLI

```bash
git clone https://github.com/amaan-bhati/youtube-to-mp3
cd youtube-to-mp3
./cli/install.sh      # installs yt-dlp + ffmpeg via Homebrew if missing, links yt2mp3 into ~/.local/bin
```

```bash
yt2mp3                                   # paste links one by one, empty line to quit
yt2mp3 https://youtu.be/jNQXAC9IVRw      # convert one link
yt2mp3 -o <url>                          # convert, then open the MP3
yt2mp3 -d ~/Music <url>                  # save somewhere else (or set YT2MP3_DIR)
```

```
> https://youtu.be/jNQXAC9IVRw
-> https://www.youtube.com/watch?v=jNQXAC9IVRw
[download] 100% of  ...
saved /Users/you/Downloads/Me at the zoo.mp3
```

## Web app

Next.js 16, TypeScript and Tailwind CSS. `yt-dlp` and `ffmpeg` must be on the server's `PATH`.

```bash
npm install
npm run dev           # http://localhost:3000
```

| Route | What it does |
|---|---|
| `GET /api/info?url=<link>` | Title, channel and thumbnail (YouTube oEmbed) |
| `GET /api/download?url=<link>&title=<title>` | Streams the MP3 (yt-dlp → ffmpeg, no temp files) |

Safety: links are parsed to an 11-character video id and rebuilt as a clean `youtube.com/watch` URL before reaching yt-dlp. Processes are spawned without a shell and killed when the browser cancels. Videos over 2 hours are refused.

### Deploy

Serverless hosts (like Vercel) don't ship `yt-dlp` or `ffmpeg`, so use the Dockerfile on any container host (Fly.io, Render, Railway, a VPS):

```bash
docker build -t youtube-to-mp3 .
docker run -p 3000:3000 youtube-to-mp3
```

## Note

Only download videos you have the right to save (your own uploads, Creative Commons, or with the owner's permission). Respect YouTube's Terms of Service and copyright law where you live.

## License

MIT
