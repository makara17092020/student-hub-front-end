import Header from "@/components/Header";
import { StatsGrid } from "@/components/StatsGrid";
import { ActiveClasses } from "@/components/ActiveClasses";
import AIStudyPlanner from "@/components/AIStudyPlanner";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f9fc] pb-10">
      <div className="max-w-md mx-auto px-4 pt-6 space-y-6">
        <Header />
        <StatsGrid />
        <ActiveClasses />
        <AIStudyPlanner />
      </div>
    </main>
  );
}
