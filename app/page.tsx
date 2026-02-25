import type { Metadata } from "next";
import Navigation from "@/components/landing/Navigation";
import Hero from "@/components/landing/Hero";
import StatsMatrix from "@/components/landing/StatsMatrix";
import TopicMastery from "@/components/landing/TopicMastery";
import PracticeEngine from "@/components/landing/PracticeEngine";
import ContestAnalytics from "@/components/landing/ContestAnalytics";
import Leaderboard from "@/components/landing/Leaderboard";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "CodeNexus — Your Unified Coding Dashboard",
  description: "Track LeetCode, GFG, Codeforces & CodeChef in one place. Get AI-powered daily plans, discover weak topics, and level up faster.",
  openGraph: {
    title: "CodeNexus — Your Unified Coding Dashboard",
    description: "Connect all your coding profiles. Get smart daily practice plans. Dominate the leaderboard.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navigation />
      <Hero />
      <StatsMatrix />
      <TopicMastery />
      <PracticeEngine />
      <ContestAnalytics />
      <Leaderboard />
      <Footer />
    </main>
  );
}
