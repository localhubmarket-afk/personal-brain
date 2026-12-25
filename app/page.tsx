import type { Metadata } from "next";
import { HeaderBar } from "@/components/HeaderBar";
import { MissionHero } from "@/components/MissionHero";
import { VerifiableProofStrip } from "@/components/VerifiableProofStrip";
import { SignalFirewallStrip } from "@/components/SignalFirewallStrip";
import { SystemsBentoGrid } from "@/components/SystemsBentoGrid";
import { WhyIBuildBand } from "@/components/WhyIBuildBand";
import { AskTheBrain } from "@/components/AskTheBrain";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-full flex flex-col bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <HeaderBar activeRoute="home" />
      <main id="main-content" className="flex-1">
        <MissionHero />
        <VerifiableProofStrip />
        <SignalFirewallStrip />
        <SystemsBentoGrid />
        <WhyIBuildBand />
        <AskTheBrain />
      </main>
      <SiteFooter locale="en" />
    </div>
  );
}
