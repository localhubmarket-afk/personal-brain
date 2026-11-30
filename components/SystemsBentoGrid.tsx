"use client";

import { useCallback, useRef, useState } from "react";
import {
  systemsData,
  type SystemDiagramId,
  type SystemProject,
} from "@/data/brainData";
import { SystemDetailDrawer } from "@/components/SystemDetailDrawer";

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
  const [activeProject, setActiveProject] = useState<SystemProject | null>(
    null
  );
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedIdRef = useRef<string | null>(null);

  const openProject = useCallback((project: SystemProject) => {
    lastOpenedIdRef.current = project.id;
    setActiveProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
    const lastId = lastOpenedIdRef.current;
    if (lastId) {
      requestAnimationFrame(() => {
        triggerRefs.current[lastId]?.focus();
      });
    }
  }, []);

  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 pb-6 border-b border-[var(--border-card)]">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">
            03 / SHIPPED ARCHITECTURE &amp; GOVERNANCE BOUNDARIES
          </div>
          <h2
            id="systems-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2"
          >
            Connected Systems Grid
          </h2>
          <div className="max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            Sovereign Canadian GovTech SaaS, open-source W3C COGA R&amp;D, and
            separately governed BC non-profit infrastructure engineered to WCAG
            2.2 Level AA.
          </div>
        </div>

        {/* Asymmetric 4-Card Bento Grid (7/5 + 5/7 on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {systemsData.map((project) => {
            const colSpanClass =
              project.bentoSpan === "wide" ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <article
                key={project.id}
                onClick={(event) => {
                  const target = event.target as HTMLElement;
                  if (target.closest("a") || target.closest("button")) {
                    return;
                  }
                  openProject(project);
                }}
                className={`${colSpanClass} flex flex-col justify-between border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 sm:p-7 hover:border-[var(--border-interactive)] transition-colors cursor-pointer`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-focus)] font-bold">
                      {project.code} • {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-card)] px-2 py-0.5">
                      {project.statusLabel}
                    </span>
                  </div>

                  {project.governanceBadge && (
                    <div className="mb-3 inline-block font-mono text-[11px] font-semibold text-[var(--text-primary)] bg-[var(--accent-subtle)] border border-[var(--accent-focus)] px-2.5 py-1">
                      {project.governanceBadge}
                    </div>
                  )}

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
                    {project.name}
                  </h3>

                  {/* Bespoke 1px Inline SVG Mini-Architecture Diagram */}
                  <div className="mb-5 border border-[var(--border-card)] bg-[var(--bg-surface)] px-3 py-2">
                    <MiniArchitectureDiagram id={project.diagramId} />
                  </div>

                  {/* Strictly Scannable Fields */}
                  <dl className="space-y-3.5 text-sm">
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                        Barrier Removed
                      </dt>
                      <dd className="text-[var(--text-primary)] leading-relaxed">
                        {project.barrierRemoved}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                        Architecture
                      </dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {project.architecture.map((stackItem) => (
                          <span
                            key={stackItem}
                            className="font-mono text-xs px-2 py-1 bg-[var(--bg-surface)] border border-[var(--border-card)] text-[var(--text-primary)]"
                          >
                            {stackItem}
                          </span>
                        ))}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                        WCAG 2.2 &amp; Cognitive Standard
                      </dt>
                      <dd className="text-[var(--text-secondary)] leading-relaxed">
                        {project.wcagStandard}
                      </dd>
                    </div>

                    {project.verificationSlot && (
                      <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-3">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-focus)] font-bold mb-1">
                          CI/CD &amp; Cognitive Telemetry
                        </dt>
                        <dd className="text-xs text-[var(--text-primary)] leading-relaxed">
                          {project.verificationSlot}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Live Proof Links + Drawer Trigger */}
                <div className="mt-6 pt-4 border-t border-[var(--border-card)] flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.proofLinks.length > 0 ? (
                      project.proofLinks.map((proof) => (
                        <a
                          key={proof.url}
                          href={proof.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                        >
                          <span>{proof.label}</span>
                          <span aria-hidden="true" className="font-mono">
                            ↗
                          </span>
                        </a>
                      ))
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center font-mono text-xs text-[var(--text-secondary)] px-2.5 border border-[var(--border-card)] bg-[var(--bg-surface)]">
                        Shared Cross-System Standard
                      </span>
                    )}
                  </div>

                  <button
                    ref={(el) => {
                      triggerRefs.current[project.id] = el;
                    }}
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>Architecture Specs</span>
                    <span aria-hidden="true" className="font-mono">
                      →
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <SystemDetailDrawer project={activeProject} onClose={closeProject} />
    </section>
  );
}
