import Link from "next/link";
import { signalFirewallCards } from "@/data/brainData";

export function SignalFirewallStrip() {
  return (
    <section
      id="audience-routing"
      aria-labelledby="audience-routing-heading"
      className="border-b border-[var(--border-card)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6 pb-4 border-b border-[var(--border-card)]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] mb-1">
              Signal-Firewalled Routing
            </div>
            <h2
              id="audience-routing-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              Direct Paths by Audience
            </h2>
          </div>
          <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
            Commercial SaaS • Press &amp; Media • Open Source &amp; Non-Profit
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {signalFirewallCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between border border-[var(--border-card)] bg-[var(--surface-sand)] p-5 sm:p-6"
            >
              <div>
                <div className="mb-3">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[var(--accent-pine)] border border-[var(--accent-pine)] bg-[var(--bg-surface)] px-2.5 py-1">
                    {card.boundaryNote}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-2">
                  {card.audience}
                </h3>

                <p className="text-base text-[var(--text-secondary)] leading-[1.6] mb-4">
                  {card.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-card)]">
                {card.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[var(--accent-focus)] text-[#FFFFFF] border border-[var(--accent-focus)] hover:opacity-90 transition-opacity"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
