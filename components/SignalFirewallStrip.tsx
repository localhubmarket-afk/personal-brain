import Link from "next/link";
import { signalFirewallCards } from "@/data/brainData";

export function SignalFirewallStrip() {
  return (
    <section
      id="audience-routing"
      aria-labelledby="audience-routing-heading"
      className="border-b border-[var(--border-card)] bg-[var(--surface-elevated)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-5 pb-3 border-b border-[var(--border-card)]">
          <h2
            id="audience-routing-heading"
            className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]"
          >
            Signal-Firewalled Audience Routing
          </h2>
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            Commercial SaaS • Press • Career History • Non-Profit &amp; Open Source
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {signalFirewallCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between border border-[var(--border-card)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-focus)]">
                    {card.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] border border-[var(--border-card)] bg-[var(--surface-elevated)] px-2 py-0.5">
                    {card.boundaryNote}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {card.audience}
                </h3>

                <div className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  {card.summary}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border-card)]">
                {card.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="font-mono">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="font-mono">
                        →
                      </span>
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
