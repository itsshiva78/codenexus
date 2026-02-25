import type { Metadata } from "next";
import { Orbitron, Roboto } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CodeNexus — Unified Coding Progress Dashboard",
  description:
    "Connect all your coding profiles in one place. Track LeetCode, GFG, Codeforces, and CodeChef progress. Get AI-powered daily practice plans to level up faster.",
  keywords: [
    "coding tracker",
    "leetcode",
    "competitive programming",
    "coding progress",
    "practice planner",
  ],
  openGraph: {
    title: "CodeNexus — Unified Coding Progress Dashboard",
    description:
      "Your Spotify Wrapped for coding. Track all platforms, discover weak topics, get a smart daily plan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${roboto.variable}`} suppressHydrationWarning>
      <body className="bg-black text-white antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
