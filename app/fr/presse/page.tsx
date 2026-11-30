import type { Metadata } from "next";
import { HeaderBar } from "@/components/HeaderBar";
import { PressKitView } from "@/components/PressKitView";
import { SiteFooter } from "@/components/SiteFooter";
import { pressKitFr } from "@/data/pressData";

export const metadata: Metadata = {
  title: "Dossier de presse et fiche factuelle (FR)",
  description:
    "Dossier de presse bilingue sans authentification de François Forestier : fiche factuelle datée, cinq axes réglementaires 2026–2027, biographies prêtes à copier, preuves d'audit et accès investisseurs cloisonné.",
  alternates: {
    canonical: "/fr/presse",
    languages: {
      "en-CA": "/press",
      "fr-CA": "/fr/presse",
      "x-default": "/press",
    },
  },
};

export default function FrenchPressPage() {
  return (
    <div
      lang="fr"
      className="min-h-full flex flex-col bg-[var(--bg-surface)] text-[var(--text-primary)]"
    >
      <HeaderBar activeRoute="press-fr" />
      <main id="main-content" className="flex-1">
        <PressKitView content={pressKitFr} />
      </main>
      <SiteFooter locale="fr" />
    </div>
  );
}
