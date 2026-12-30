import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between bg-yt-bg px-4">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Menu"
          className="grid size-10 place-items-center rounded-full hover:bg-yt-hover"
        >
          <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
            <path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z" />
          </svg>
        </button>
        <Link href="/" className="flex items-center gap-1" aria-label="yt2mp3 home">
          <span className="grid h-5 w-7 place-items-center rounded-md bg-yt-red">
            <svg viewBox="0 0 24 24" className="size-3.5 fill-white" aria-hidden>
              <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tighter">yt2mp3</span>
        </Link>
      </div>
      <span className="flex items-center gap-2 rounded-full border border-yt-border px-3 py-1.5 text-sm font-medium text-yt-blue">
        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.4 14.2-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z" />
        </svg>
        No sign in needed
      </span>
    </header>
  );
}
