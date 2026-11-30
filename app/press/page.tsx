import type { Metadata } from "next";
import { HeaderBar } from "@/components/HeaderBar";
import { PressKitView } from "@/components/PressKitView";
import { SiteFooter } from "@/components/SiteFooter";
import { pressKitEn } from "@/data/pressData";

export const metadata: Metadata = {
  title: "Press Kit & Factual Reference (EN)",
  description:
    "Unauthenticated English press kit for François Forestier: dated one-page fact sheet, 2026–2027 accessibility regulatory commentary beats, copy-paste bios, audit proof, and separated venture briefing gate.",
  alternates: {
    canonical: "/press",
    languages: {
      "en-CA": "/press",
      "fr-CA": "/fr/presse",
      "x-default": "/press",
    },
  },
};

export default function EnglishPressPage() {
  return (
    <div className="min-h-full flex flex-col bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <HeaderBar activeRoute="press-en" />
      <main id="main-content" className="flex-1">
        <PressKitView content={pressKitEn} />
      </main>
      <SiteFooter locale="en" />
    </div>
  );
}
