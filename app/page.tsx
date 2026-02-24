import Navigation from "@/components/landing/Navigation";
import Hero from "@/components/landing/Hero";
import StatsMatrix from "@/components/landing/StatsMatrix";
import TopicMastery from "@/components/landing/TopicMastery";
import PracticeEngine from "@/components/landing/PracticeEngine";
import ContestAnalytics from "@/components/landing/ContestAnalytics";
import Leaderboard from "@/components/landing/Leaderboard";
import Footer from "@/components/landing/Footer";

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
