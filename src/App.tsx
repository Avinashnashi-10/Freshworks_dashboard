import { useState } from "react";
import { TopNav } from "./components/TopNav";
import { OverviewSection } from "./components/OverviewSection";
import { LeadershipSection } from "./components/LeadershipSection";
import { NetworkSection } from "./components/NetworkSection";
import { AnalyticsSection } from "./components/AnalyticsSection";
import { LocationsSection } from "./components/LocationsSection";
import { PipelineSection } from "./components/PipelineSection";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#060a12] pb-16 relative overflow-hidden">
      <div className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 -right-24 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none fixed bottom-0 left-1/3 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl" />

      <TopNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        <OverviewSection />
        <LeadershipSection searchQuery={searchQuery} />
        <NetworkSection searchQuery={searchQuery} />
        <AnalyticsSection />
        <LocationsSection searchQuery={searchQuery} />
        <PipelineSection />
      </main>
    </div>
  );
}
