import Link from "next/link";
import { systemsData, type SystemDiagramId } from "@/data/brainData";

function MiniArchitectureDiagram({ id }: { id: SystemDiagramId }) {
  switch (id) {
    case "municipal-workflow":
      return (
        <svg
          viewBox="0 0 320 76"
          aria-hidden="true"
          className="h-[72px] w-full text-[var(--text-primary)]"
        >
          <rect
            x="4"
            y="16"
            width="84"
            height="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="46"
            y="35"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            EN/FR VENDOR
          </text>
          <text
            x="46"
            y="49"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            WCAG 2.2 AA
          </text>

          <line
            x1="88"
            y1="38"
            x2="118"
            y2="38"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />

          <rect
            x="118"
            y="10"
            width="88"
            height="56"
            fill="none"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />
          <text
            x="162"
            y="33"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            PERMIT + MAP
          </text>
          <text
            x="162"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            ZERO-PII RLS
          </text>

          <line
            x1="206"
            y1="38"
            x2="234"
            y2="38"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />

          <rect
            x="234"
            y="16"
            width="82"
            height="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="275"
            y="35"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            CITY / MARKET
          </text>
          <text
            x="275"
            y="49"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            CA SOVEREIGN
          </text>
        </svg>
      );

    case "cognitive-training":
      return (
        <svg
          viewBox="0 0 320 76"
          aria-hidden="true"
          className="h-[72px] w-full text-[var(--text-primary)]"
        >
          <rect
            x="4"
            y="18"
            width="92"
            height="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="50"
            y="36"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            − / + STEPPERS
          </text>
          <text
            x="50"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            W3C COGA
          </text>

          <line
            x1="96"
            y1="38"
            x2="118"
            y2="38"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />

          <rect
            x="118"
            y="14"
            width="86"
            height="48"
            fill="none"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />
          <text
            x="161"
            y="35"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            SENSORY CALM
          </text>
          <text
            x="161"
            y="49"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            48PX TARGETS
          </text>

          <line
            x1="204"
            y1="38"
            x2="226"
            y2="38"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />

          <rect
            x="226"
            y="18"
            width="90"
            height="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="271"
            y="36"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            AXE + NASA-TLX
          </text>
          <text
            x="271"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            NO RESET
          </text>
        </svg>
      );

    case "cultural-commons":
      return (
        <svg
          viewBox="0 0 320 76"
          aria-hidden="true"
          className="h-[72px] w-full text-[var(--text-primary)]"
        >
          <rect
            x="4"
            y="18"
            width="88"
            height="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="48"
            y="36"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            BC-S0085233
          </text>
          <text
            x="48"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            NON-PROFIT
          </text>

          <line
            x1="92"
            y1="38"
            x2="116"
            y2="38"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />

          <rect
            x="116"
            y="12"
            width="90"
            height="52"
            fill="none"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />
          <text
            x="161"
            y="34"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            NATIVE CSS
          </text>
          <text
            x="161"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            4 LANGUAGES
          </text>

          <line
            x1="206"
            y1="38"
            x2="230"
            y2="38"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />

          <rect
            x="230"
            y="18"
            width="86"
            height="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="273"
            y="36"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            0% FEE / FREE
          </text>
          <text
            x="273"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            PUBLIC + ART
          </text>
        </svg>
      );

    case "shared-blueprint":
      return (
        <svg
          viewBox="0 0 320 76"
          aria-hidden="true"
          className="h-[72px] w-full text-[var(--text-primary)]"
        >
          <rect
            x="8"
            y="10"
            width="112"
            height="56"
            fill="none"
            stroke="var(--accent-focus)"
            strokeWidth="1.5"
          />
          <text
            x="64"
            y="33"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            fontFamily="monospace"
          >
            COGA + CSS
          </text>
          <text
            x="64"
            y="48"
            textAnchor="middle"
            fontSize="8"
            fill="var(--text-secondary)"
            fontFamily="monospace"
          >
            CAN-ASC-3.1/6.2
          </text>

          <path
            d="M 120 24 L 188 16 M 120 38 L 188 38 M 120 52 L 188 60"
            stroke="var(--accent-focus)"
            strokeWidth="1.4"
            fill="none"
          />

          <rect
            x="188"
            y="6"
            width="124"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="250"
            y="18"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
            fontFamily="monospace"
          >
            LOCAL MARKET HUB
          </text>

          <rect
            x="188"
            y="29"
            width="124"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="250"
            y="41"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
            fontFamily="monospace"
          >
            7AM-GYM-APP
          </text>

          <rect
            x="188"
            y="52"
            width="124"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <text
            x="250"
            y="64"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
            fontFamily="monospace"
          >
            WESTPACIFIC ART
          </text>
        </svg>
      );
  }
}

export function SystemsBentoGrid() {
  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8 pb-6 border-b border-[var(--border-card)]">
          <div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] mb-2">
              Shipped Systems &amp; Governance Boundaries
            </div>
            <h2
              id="systems-heading"
              className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-2"
            >
              Connected Systems in Production
            </h2>
            <p className="text-[1.125rem] text-[var(--text-secondary)] leading-[1.6] max-w-[65ch]">
              Commercial municipal software, open-source cognitive fitness
              tools, and an independently governed British Columbia arts
              society built to remove everyday digital barriers.
            </p>
          </div>

          <Link
            href="/map"
            className="inline-flex min-h-[44px] min-w-[44px] self-start lg:self-auto items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[var(--surface-sand)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
          >
            <span>Open 12-Node System Map</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Asymmetric 4-Card Bento Grid (7/5 + 5/7 on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {systemsData.map((project) => {
            const colSpanClass =
              project.bentoSpan === "wide" ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <article
                key={project.id}
                className={`${colSpanClass} flex flex-col justify-between border border-[var(--border-card)] bg-[var(--surface-sand)] p-6 sm:p-8`}
              >
                <div>
                  {project.id === "local-market-hub" && (
                    <>
                      {/* PHASE 2 ASSET SLOT 2/5: Local Market Hub Flagship Product Plate (16:10 AVIF/WebP) mounts here once uploaded to public/images/ */}
                    </>
                  )}
                  {(project.id === "7am-gym-app" ||
                    project.id === "westpacific-local-art") && (
                    <>
                      {/* PHASE 2 ASSET SLOT 3/5: Paired System Interface Plate (AVIF/WebP) mounts here once uploaded to public/images/ */}
                    </>
                  )}

                  {/* Plain-Language Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                      {project.code} • {project.category}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-card)] px-2.5 py-1">
                      {project.statusLabel}
                    </span>
                  </div>

                  {project.governanceBadge && (
                    <div className="mb-3 inline-block text-xs font-semibold text-[var(--accent-pine)] bg-[var(--bg-surface)] border border-[var(--accent-pine)] px-2.5 py-1">
                      {project.governanceBadge}
                    </div>
                  )}

                  <h3 className="text-2xl sm:text-[1.625rem] font-bold tracking-tight text-[var(--text-primary)] mb-3">
                    {project.name}
                  </h3>

                  <p className="text-[1.125rem] text-[var(--text-primary)] leading-[1.6] mb-4 max-w-[65ch]">
                    {project.plainOutcome}
                  </p>

                  <ul className="space-y-2.5 mb-5 text-base text-[var(--text-secondary)]">
                    {project.plainHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 leading-[1.55]"
                      >
                        <span
                          aria-hidden="true"
                          className="font-bold text-[var(--accent-pine)] mt-0.5 shrink-0"
                        >
                          •
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Two-Layer Self-Assessed WCAG Label */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-card)] pt-3.5 mb-4">
                    <span className="text-xs sm:text-sm font-semibold text-[var(--accent-pine)]">
                      {project.wcagShortLabel}
                    </span>
                    <Link
                      href={project.accessibilityReportHref}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1 px-2.5 text-xs sm:text-sm font-semibold text-[var(--accent-focus)] underline underline-offset-4"
                    >
                      <span>Accessibility report</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>

                  {/* Native Collapsible Technical & Compliance Proof Drawer */}
                  <details className="group border border-[var(--border-card)] bg-[var(--bg-surface)]">
                    <summary className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-stone)] transition-colors cursor-pointer select-none">
                      <span>Technical &amp; Compliance Proof</span>
                      <span
                        aria-hidden="true"
                        className="text-xs font-bold text-[var(--accent-focus)] transition-transform group-open:rotate-180"
                      >
                        ▾
                      </span>
                    </summary>

                    <div className="border-t border-[var(--border-card)] p-4 space-y-4">
                      <div className="border border-[var(--border-card)] bg-[var(--surface-sand)] px-3 py-2">
                        <MiniArchitectureDiagram id={project.diagramId} />
                      </div>

                      <div>
                        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                          Architecture &amp; Stack
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.architecture.map((stackItem) => (
                            <span
                              key={stackItem}
                              className="font-mono text-xs px-2 py-1 bg-[var(--surface-sand)] border border-[var(--border-card)] text-[var(--text-primary)]"
                            >
                              {stackItem}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                          Statutory &amp; Technical Specifications
                        </div>
                        <ul className="space-y-2 font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                          {project.statutorySpecs.map((spec) => (
                            <li key={spec} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="text-[var(--accent-focus)] font-bold shrink-0"
                              >
                                →
                              </span>
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {project.verificationSlot && (
                        <div className="border border-[var(--border-card)] bg-[var(--surface-sand)] p-3 font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                          <strong className="block uppercase tracking-wider text-[var(--accent-focus)] mb-1">
                            CI/CD &amp; Cognitive Telemetry
                          </strong>
                          {project.verificationSlot}
                        </div>
                      )}
                    </div>
                  </details>
                </div>

                {/* Live Proof Links */}
                <div className="mt-6 pt-4 border-t border-[var(--border-card)] flex flex-wrap items-center gap-2.5">
                  {project.proofLinks.length > 0 ? (
                    project.proofLinks.map((proof, idx) => (
                      <a
                        key={proof.url}
                        href={proof.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors ${
                          idx === 0
                            ? "bg-[var(--accent-focus)] text-[#FFFFFF] border-[var(--accent-focus)] hover:opacity-90"
                            : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-interactive)] hover:border-[var(--accent-focus)]"
                        }`}
                      >
                        <span>{proof.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))
                  ) : (
                    <Link
                      href="/map"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                    >
                      <span>Inspect Shared Map (/map)</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
