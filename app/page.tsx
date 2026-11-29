import { HeaderBar } from "@/components/HeaderBar";
import { MissionHero } from "@/components/MissionHero";
import { SpatialSystemMap } from "@/components/SpatialSystemMap";
import { SystemsBentoGrid } from "@/components/SystemsBentoGrid";
import { AskTheBrain } from "@/components/AskTheBrain";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <div className="min-h-full flex flex-col bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <HeaderBar />
      <main id="main-content" className="flex-1">
        <MissionHero />
        <SpatialSystemMap />
        <SystemsBentoGrid />
        <AskTheBrain />
      </main>
      <SiteFooter />
    </div>
  );
}
