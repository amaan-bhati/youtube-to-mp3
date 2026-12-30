import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "YouTube to MP3 Converter, Free",
  description:
    "Convert any YouTube video to MP3 for free. No sign in, no sign up, no credit card.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="min-h-screen bg-yt-bg font-sans text-yt-text antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
