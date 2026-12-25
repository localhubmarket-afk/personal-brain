import type { Metadata } from "next";
import Link from "next/link";
import { HeaderBar } from "@/components/HeaderBar";
import { SpatialSystemMap } from "@/components/SpatialSystemMap";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Interactive Spatial System Map",
  description:
    "Interactive 12-node architecture map and structured screen-reader list view tracing how WCAG 2.2 Level AA, W3C COGA, and zero-PII systems connect across François Forestier's deployments.",
  alternates: {
    canonical: "/map",
  },
};

export default function SystemMapPage() {
  return (
    <div className="min-h-full flex flex-col bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <HeaderBar activeRoute="map" />
      <main id="main-content" className="flex-1">
        <div className="border-b border-[var(--border-card)] bg-[var(--surface-sand)]">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] min-w-[44px] items-center px-3.5 py-2 text-sm font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
            >
              ← Back to Systems Hub
            </Link>
            <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
              Dedicated Architecture Route • Desktop Visual Map &amp; Mobile Structured List
            </span>
          </div>
        </div>
        <SpatialSystemMap />
      </main>
      <SiteFooter locale="en" />
    </div>
  );
}
