import { identityData } from "@/data/brainData";

export function MissionHero() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)] blueprint-grid"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl bg-[var(--bg-surface)] border border-[var(--border-card)] p-6 sm:p-10 lg:p-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-card)] pb-3 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
            <span>01 / UNIFIED MISSION THESIS</span>
            <span>VANCOUVER, BC • EN / FR</span>
          </div>

          <h1
            id="mission-heading"
            className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] mb-4"
          >
            {identityData.heroHeadline}
          </h1>

          <div className="text-lg sm:text-2xl font-medium text-[var(--text-primary)] leading-snug mb-6">
            {identityData.heroSubheadline}
          </div>

          <p className="max-w-[66ch] text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {identityData.heroThesisSentences.join(" ")}
          </p>

          <ul
            aria-label="Core thesis pillars"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6"
          >
            {identityData.heroChips.map((chip, index) => (
              <li
                key={chip}
                className="flex items-center gap-2.5 border border-[var(--border-card)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-[var(--accent-focus)] font-bold"
                >
                  0{index + 1}
                </span>
                <span>{chip}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-card)]">
            <a
              href="#system-map"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity"
            >
              Explore Spatial System Map ↓
            </a>
            <a
              href={identityData.links.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-4 text-sm font-medium bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:bg-[var(--surface-muted)] transition-colors"
            >
              <span>{identityData.links.linkedinLabel}</span>
              <span aria-hidden="true" className="font-mono text-xs">
                ↗
              </span>
            </a>
            <a
              href={identityData.links.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-4 text-sm font-medium bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:bg-[var(--surface-muted)] transition-colors"
            >
              <span>{identityData.links.githubLabel}</span>
              <span aria-hidden="true" className="font-mono text-xs">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
