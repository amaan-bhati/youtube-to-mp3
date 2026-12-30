import Converter from "@/components/Converter";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-4 pb-24">
      <h1 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        YouTube video to MP3 converter
      </h1>
      <p className="mt-3 mb-8 max-w-xl text-center text-base text-yt-muted">
        Free of cost. No sign in, no sign up, no credit card. Nothing needed.
      </p>
      <Converter />
    </main>
  );
}
