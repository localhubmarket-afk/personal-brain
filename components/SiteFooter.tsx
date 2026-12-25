import Link from "next/link";
import { identityData } from "@/data/brainData";

interface SiteFooterProps {
  locale?: "en" | "fr";
}

const FOOTER_EXTERNAL_LINKS = [
  {
    label: identityData.links.linkedinLabel,
    href: identityData.links.linkedinUrl,
  },
  {
    label: identityData.links.githubLabel,
    href: identityData.links.githubUrl,
  },
  {
    label: "Local Market Hub",
    href: "https://www.localmarkethub.ca/",
  },
  {
    label: "7am-gym-app",
    href: "https://7am-gym-app.vercel.app/",
  },
  {
    label: "WestPacific LOCAL ART (BC-S0085233)",
    href: "https://westpacific-website.vercel.app/",
  },
] as const;

export function SiteFooter({ locale = "en" }: SiteFooterProps) {
  const isFrench = locale === "fr";

  return (
    <footer className="bg-[var(--surface-sand)] text-[var(--text-primary)] border-t border-[var(--border-card)]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col gap-6 pb-6 border-b border-[var(--border-card)] lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {identityData.displayName} —{" "}
              {isFrench
                ? "Architecte principal de systèmes d'accessibilité et opérateur commercial"
                : identityData.primaryTitle}
            </div>
            <div className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
              {identityData.location} • {identityData.timeZone} •{" "}
              {identityData.languages.join(" / ")}
            </div>
          </div>

          <nav
            aria-label={
              isFrench
                ? "Liens directs de vérification"
                : "Direct verification links"
            }
            className="flex flex-wrap items-center gap-2"
          >
            <a
              href={identityData.links.mailto}
              className="inline-flex min-h-[44px] min-w-[44px] items-center px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              {identityData.links.email}
            </a>

            <Link
              href="/map"
              className="inline-flex min-h-[44px] min-w-[44px] items-center px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              {isFrench ? "Carte système (/map)" : "System Map (/map)"}
            </Link>

            <Link
              href="/press"
              className="inline-flex min-h-[44px] min-w-[44px] items-center px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              Press Kit (EN)
            </Link>

            <Link
              href="/fr/presse"
              className="inline-flex min-h-[44px] min-w-[44px] items-center px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              Dossier de presse (FR)
            </Link>

            {FOOTER_EXTERNAL_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Two-Layer WCAG Label + Colophon Metadata */}
        <div className="pt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-1 text-xs sm:text-sm font-semibold text-[var(--accent-pine)] bg-[var(--bg-surface)] border border-[var(--accent-pine)]">
              {isFrench
                ? "WCAG 2.2 AA — Auto-évalué (nov. 2026)"
                : identityData.wcagShortLabel}
            </span>
            <Link
              href={
                isFrench ? "/fr/presse#audit-datasets" : "/press#audit-datasets"
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1 px-2 text-xs sm:text-sm font-semibold text-[var(--accent-focus)] underline underline-offset-4"
            >
              <span>
                {isFrench ? "Rapport d'accessibilité" : "Accessibility report"}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
            <strong className="font-semibold text-[var(--text-primary)]">
              {isFrench
                ? "Colophon d'ingénierie WCAG 2.2 niveau AA :"
                : "WCAG 2.2 Level AA Engineering Colophon:"}
            </strong>{" "}
            {isFrench
              ? "Conçu selon les exigences WCAG 2.2 niveau AA (méthodologie auto-évaluée VPAT 2.5Rev INT) : titres Source Serif 4, corps Lexend à 1,125 rem (18 px), anneaux de focus #145199 de 3 px, cibles interactives >= 44x44 px, navigation clavier complète et préférences CSS natives respectant prefers-reduced-motion et prefers-contrast (EN 301 549 v4.1.1 clause 9.7). WESTPACIFIC LOCAL ART SOCIETY (BC-S0085233) est un organisme sans but lucratif indépendant distinct des activités SaaS commerciales."
              : `${identityData.complianceStatement} WESTPACIFIC LOCAL ART SOCIETY (BC-S0085233) operates under independent non-profit governance separate from commercial SaaS.`}
          </div>
        </div>
      </div>
    </footer>
  );
}
