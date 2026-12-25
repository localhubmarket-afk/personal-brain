import Link from "next/link";
import type { PressKitContent } from "@/data/pressData";
import { CopyBioCard } from "@/components/CopyBioCard";

interface PressKitViewProps {
  content: PressKitContent;
}

export function PressKitView({ content }: PressKitViewProps) {
  const isFrench = content.locale === "fr";

  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Top Bar: Back Link + Prominent EN / FR Switcher */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-[var(--border-card)]">
        <Link
          href="/"
          className="inline-flex min-h-[44px] min-w-[44px] self-start items-center px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:bg-[var(--surface-muted)] transition-colors"
        >
          {content.backToHubLabel}
        </Link>

        <nav
          aria-label={content.langSwitchLabel}
          className="inline-grid grid-cols-2 border border-[var(--border-interactive)] bg-[var(--surface-elevated)] self-start sm:self-auto"
        >
          <Link
            href="/press"
            hrefLang="en-CA"
            aria-current={!isFrench ? "page" : undefined}
            className={`toggle-seg-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-xs sm:text-sm ${
              !isFrench ? "" : ""
            }`}
            data-state={!isFrench ? "active" : "inactive"}
          >
            English (/press)
          </Link>
          <Link
            href="/fr/presse"
            hrefLang="fr-CA"
            aria-current={isFrench ? "page" : undefined}
            className="toggle-seg-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-xs sm:text-sm border-l border-[var(--border-interactive)]"
            data-state={isFrench ? "active" : "inactive"}
          >
            Français (/fr/presse)
          </Link>
        </nav>
      </div>

      {/* Page Title Banner */}
      <header className="border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-focus)] font-bold mb-3">
          <span>{content.eyebrow}</span>
          <span>
            {content.factSheet.lastUpdatedLabel}:{" "}
            <time dateTime={content.lastUpdated}>{content.lastUpdated}</time>
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          {content.pageTitle}
        </h1>
        <div className="max-w-3xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {content.pageSubtitle}
        </div>
      </header>

      {/* BLOCK 1: Dated One-Page Fact Sheet (Zero Adjectives) */}
      <section
        id="fact-sheet"
        aria-labelledby="fact-sheet-heading"
        className="scroll-mt-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[var(--border-card)]">
          <h2
            id="fact-sheet-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
          >
            {content.factSheet.sectionTitle}
          </h2>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {content.factSheet.lastUpdatedLabel}:{" "}
            <time dateTime={content.lastUpdated}>{content.lastUpdated}</time>
          </span>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {content.factSheet.fields.map((field) => (
            <div
              key={field.term}
              className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-4"
            >
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                {field.term}
              </dt>
              <dd className="text-sm sm:text-base font-medium text-[var(--text-primary)] leading-snug">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-3">
          {content.factSheet.deploymentsTitle}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {content.factSheet.deployments.map((dep) => (
            <div
              key={dep.url}
              className="flex flex-col justify-between border border-[var(--border-card)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-bold text-base text-[var(--text-primary)]">
                    {dep.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-focus)] font-semibold">
                    {dep.launchYear}
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  {dep.classification}
                </div>
              </div>
              <a
                href={dep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] self-start items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
              >
                <span>{dep.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                <span aria-hidden="true" className="font-mono">
                  ↗
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* BLOCK 2: Five On-the-Record Commentary Beats + Regulatory Catalysts */}
      <section
        id="commentary-beats"
        aria-labelledby="beats-heading"
        className="scroll-mt-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      >
        <div className="pb-4 mb-6 border-b border-[var(--border-card)]">
          <h2
            id="beats-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2"
          >
            {content.beatsSection.sectionTitle}
          </h2>
          <div className="text-sm sm:text-base text-[var(--text-secondary)]">
            {content.beatsSection.sectionIntro}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {content.beatsSection.beats.map((beat) => (
            <article
              key={beat.code}
              className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-5"
            >
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-focus)] mb-1.5">
                {beat.code}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2 leading-snug">
                {beat.title}
              </h3>
              <div className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                {beat.summary}
              </div>
              <div className="font-mono text-[11px] text-[var(--text-primary)] border-t border-[var(--border-card)] pt-2">
                {beat.standardsCited}
              </div>
            </article>
          ))}
        </div>

        {/* Statutory Catalysts Reference Table */}
        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-3">
          {content.beatsSection.catalystsTitle}
        </h3>
        <div className="w-full overflow-x-auto border border-[var(--border-card)]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[var(--bg-surface)] border-b border-[var(--border-card)]">
              <tr>
                {content.beatsSection.catalystsHeaders.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] px-3.5 py-3"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-card)]">
              {content.beatsSection.catalysts.map((item) => (
                <tr key={item.id}>
                  <td className="font-mono font-semibold text-[var(--accent-focus)] px-3.5 py-3 whitespace-nowrap">
                    {item.effectiveDate}
                  </td>
                  <td className="font-medium text-[var(--text-primary)] px-3.5 py-3 whitespace-nowrap">
                    {item.jurisdiction}
                  </td>
                  <td className="font-semibold text-[var(--text-primary)] px-3.5 py-3">
                    {item.instrument}
                  </td>
                  <td className="text-[var(--text-secondary)] px-3.5 py-3 leading-relaxed">
                    {item.operationalImpact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* BLOCK 3: Copy-Paste Bilingual Bios */}
      <section
        id="bios"
        aria-labelledby="bios-heading"
        className="scroll-mt-24 space-y-4"
      >
        <div className="pb-2">
          <h2
            id="bios-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1"
          >
            {content.biosSection.sectionTitle}
          </h2>
          <div className="text-sm sm:text-base text-[var(--text-secondary)]">
            {content.biosSection.sectionIntro}
          </div>
        </div>

        <div className="space-y-4">
          {content.biosSection.bios.map((bio) => (
            <CopyBioCard
              key={bio.id}
              bio={bio}
              copyLabel={content.biosSection.copyLabel}
              copiedLabel={content.biosSection.copiedLabel}
            />
          ))}
        </div>
      </section>

      {/* BLOCK 4: Original Audit Datasets & Live Proof */}
      <section
        id="audit-datasets"
        aria-labelledby="datasets-heading"
        className="scroll-mt-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      >
        <div className="pb-4 mb-6 border-b border-[var(--border-card)]">
          <h2
            id="datasets-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1"
          >
            {content.datasetsSection.sectionTitle}
          </h2>
          <div className="text-sm sm:text-base text-[var(--text-secondary)]">
            {content.datasetsSection.sectionIntro}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {content.datasetsSection.cards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between border border-[var(--border-card)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-focus)] mb-2">
                  {card.statusTag}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2">
                  {card.title}
                </h3>
                <div className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  {card.description}
                </div>
              </div>

              {card.href && card.linkLabel ? (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] min-w-[44px] self-start items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                >
                  <span>{card.linkLabel}</span>
                  <span aria-hidden="true" className="font-mono">
                    ↗
                  </span>
                </a>
              ) : (
                <div className="inline-flex min-h-[44px] items-center px-3 py-2 font-mono text-xs text-[var(--text-secondary)] bg-[var(--surface-elevated)] border border-dashed border-[var(--border-interactive)]">
                  {card.placeholderLabel}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* BLOCK 5: Single-Click Editorial Asset Pack */}
      <section
        id="asset-pack"
        aria-labelledby="asset-pack-heading"
        className="scroll-mt-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-card)]">
          <h2
            id="asset-pack-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
          >
            {content.assetPackSection.sectionTitle}
          </h2>
          <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[var(--bg-surface)] border border-[var(--border-interactive)] text-[var(--text-primary)]">
            {content.assetPackSection.pendingBadge} •{" "}
            {content.assetPackSection.archivePath}
          </span>
        </div>

        <div className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-4">
          {content.assetPackSection.description}
        </div>

        <ul className="space-y-2 mb-6 text-sm text-[var(--text-primary)]">
          {content.assetPackSection.contentsList.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="font-mono text-xs font-bold text-[var(--accent-focus)] mt-0.5"
              >
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          {/* PHASE 2 ASSET SLOT: Editorial Portrait & Product Screenshot Bundle mounts at /press/francois-forestier-press-kit.zip once uploaded to public/press/ */}
          <span
            aria-disabled="true"
            className="inline-flex min-h-[44px] items-center px-4 py-2 font-mono text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-dashed border-[var(--border-interactive)]"
          >
            {content.assetPackSection.archivePath}{" "}
            {content.assetPackSection.pendingBadge}
          </span>

          <a
            href={content.assetPackSection.requestMailto}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--accent-focus)] text-[#FFFFFF] border border-[var(--accent-focus)] hover:opacity-90 transition-opacity"
          >
            {content.assetPackSection.requestLabel}
          </a>
        </div>
      </section>

      {/* BLOCK 6: Separated Investor Briefing Gate (Commercial SaaS ONLY — Non-Profit Strictly Excluded) */}
      <section
        id="investor-brief"
        aria-labelledby="investor-brief-heading"
        className="scroll-mt-24 border-2 border-[var(--border-interactive)] bg-[var(--bg-surface)] p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--border-card)]">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-focus)] font-bold">
            {content.investorGateSection.eyebrow}
          </span>
          <span className="font-mono text-xs text-[var(--text-primary)] bg-[var(--surface-elevated)] border border-[var(--border-card)] px-2.5 py-1">
            {content.investorGateSection.boundaryNotice}
          </span>
        </div>

        <h2
          id="investor-brief-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
        >
          {content.investorGateSection.sectionTitle}
        </h2>

        <div className="max-w-4xl text-sm sm:text-base text-[var(--text-primary)] leading-relaxed mb-6">
          {content.investorGateSection.thesisSummary}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {content.investorGateSection.dataRoomItems.map((doc, idx) => (
            <div
              key={doc}
              className="flex items-start gap-2.5 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-3.5 text-sm text-[var(--text-primary)]"
            >
              <span
                aria-hidden="true"
                className="font-mono text-xs font-bold text-[var(--accent-focus)] mt-0.5"
              >
                0{idx + 1}
              </span>
              <span>{doc}</span>
            </div>
          ))}
        </div>

        <a
          href={content.investorGateSection.ctaMailto}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity"
        >
          <span>{content.investorGateSection.ctaLabel}</span>
          <span aria-hidden="true" className="font-mono">
            →
          </span>
        </a>
      </section>

      {/* BLOCK 7: Press Coverage & Speaking Log */}
      <section
        id="speaking-log"
        aria-labelledby="speaking-log-heading"
        className="scroll-mt-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      >
        <div className="pb-4 mb-5 border-b border-[var(--border-card)]">
          <h2
            id="speaking-log-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1"
          >
            {content.coverageLogSection.sectionTitle}
          </h2>
          <div className="text-sm text-[var(--text-secondary)]">
            {content.coverageLogSection.sectionIntro}
          </div>
        </div>

        <div className="w-full overflow-x-auto border border-[var(--border-card)]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[var(--bg-surface)] border-b border-[var(--border-card)]">
              <tr>
                {content.coverageLogSection.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] px-3.5 py-3"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-card)]">
              {content.coverageLogSection.entries.map((entry) => (
                <tr key={`${entry.date}-${entry.outlet}`}>
                  <td className="font-mono font-semibold text-[var(--text-primary)] px-3.5 py-3 whitespace-nowrap">
                    {entry.date}
                  </td>
                  <td className="font-medium text-[var(--text-primary)] px-3.5 py-3">
                    {entry.outlet}
                  </td>
                  <td className="text-[var(--text-secondary)] px-3.5 py-3">
                    {entry.topic}
                  </td>
                  <td className="font-mono text-[var(--text-primary)] px-3.5 py-3 whitespace-nowrap">
                    {entry.language}
                  </td>
                  <td className="font-mono text-xs text-[var(--accent-focus)] font-semibold px-3.5 py-3">
                    {entry.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* BLOCK 8: Direct Media Contact & SLA */}
      <section
        id="media-contact"
        aria-labelledby="media-contact-heading"
        className="scroll-mt-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      >
        {/* Optional Signal / Broadcast Desk Phone Placeholder — keep out of public DOM unless explicitly enabled */}
        <h2
          id="media-contact-heading"
          className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] pb-4 mb-5 border-b border-[var(--border-card)]"
        >
          {content.contactSection.sectionTitle}
        </h2>

        <dl className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-4">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
              {content.contactSection.emailLabel}
            </dt>
            <dd>
              <a
                href={`mailto:${content.contactSection.email}`}
                className="inline-flex min-h-[44px] items-center font-semibold text-sm sm:text-base text-[var(--accent-focus)] underline underline-offset-4"
              >
                {content.contactSection.email}
              </a>
            </dd>
          </div>

          <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-4">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
              {content.contactSection.timeZoneLabel}
            </dt>
            <dd className="text-sm sm:text-base font-medium text-[var(--text-primary)] pt-2">
              {content.contactSection.timeZoneValue}
            </dd>
          </div>

          <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-4">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
              {content.contactSection.languagesLabel}
            </dt>
            <dd className="text-sm sm:text-base font-medium text-[var(--text-primary)] pt-2">
              {content.contactSection.languagesValue}
            </dd>
          </div>
        </dl>

        <div className="border-l-4 border-[var(--accent-focus)] bg-[var(--accent-subtle)] p-4 text-sm sm:text-base font-semibold text-[var(--text-primary)]">
          <span className="font-mono text-xs uppercase tracking-wider block text-[var(--accent-focus)] mb-1">
            {content.contactSection.slaLabel}
          </span>
          {content.contactSection.slaStatement}
        </div>
      </section>
    </div>
  );
}
