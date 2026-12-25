import Link from "next/link";
import { identityData } from "@/data/brainData";

export function MissionHero() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl">
          <div className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            {identityData.heroEyebrow}
          </div>

          <h1
            id="mission-heading"
            className="text-3xl sm:text-5xl lg:text-[3.375rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.12] mb-5"
          >
            {identityData.heroHeadline}
          </h1>

          <div className="text-xl sm:text-2xl font-medium text-[var(--text-primary)] leading-[1.45] mb-5 max-w-[60ch]">
            {identityData.heroSubheadline}
          </div>

          <p className="text-[1.125rem] text-[var(--text-secondary)] leading-[1.6] max-w-[65ch]">
            {identityData.heroLead}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-7 mt-7 border-t border-[var(--border-card)]">
            <a
              href="#systems"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-5 py-2.5 text-sm sm:text-base font-semibold bg-[var(--accent-focus)] text-[#FFFFFF] border border-[var(--accent-focus)] hover:opacity-90 transition-opacity"
            >
              Inspect Shipped Systems ↓
            </a>

            <Link
              href="/map"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-4 py-2.5 text-sm sm:text-base font-semibold bg-[var(--surface-sand)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              <span>Explore System Map</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/press"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-4 py-2.5 text-sm sm:text-base font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:bg-[var(--surface-sand)] transition-colors"
            >
              <span>Press Kit (EN / FR)</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* PHASE 2 ASSET SLOT 1/5: Hero Editorial Portrait (4:5 AVIF/WebP <= 85KB, fetchpriority="high") mounts in right-hand editorial column once uploaded to public/images/ */}
        </div>
      </div>
    </section>
  );
}
