import { identityData } from "@/data/brainData";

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
    label: "WestPacific LOCAL ART",
    href: "https://westpacific-website.vercel.app/",
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col gap-6 pb-6 border-b border-[var(--border-card)] lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-base font-bold text-[var(--text-primary)]">
              {identityData.displayName} — {identityData.primaryTitle}
            </div>
            <div className="text-sm text-[var(--text-secondary)] mt-1">
              {identityData.location} • {identityData.languages.join(" / ")}
            </div>
          </div>

          <nav
            aria-label="Direct verification links"
            className="flex flex-wrap items-center gap-2"
          >
            <a
              href={identityData.links.mailto}
              className="inline-flex min-h-[44px] min-w-[44px] items-center px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              {identityData.links.email}
            </a>

            {FOOTER_EXTERNAL_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="font-mono text-xs">
                  ↗
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          <strong className="font-semibold text-[var(--text-primary)]">
            WCAG 2.2 Level AA Statement:
          </strong>{" "}
          {identityData.complianceStatement}
        </div>
      </div>
    </footer>
  );
}
