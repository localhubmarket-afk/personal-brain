"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  brainClusters,
  brainEdges,
  brainNodes,
  type BrainClusterId,
  type BrainNode,
} from "@/data/brainData";

type ViewPreference = "auto" | "map" | "list";

const CLUSTER_ACCENT_LABELS: Record<BrainClusterId, string> = {
  core: "CORE",
  standards: "STD",
  systems: "SYS",
  stack: "TECH",
};

export function SpatialSystemMap() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    "core-economic-access"
  );
  const [viewPreference, setViewPreference] = useState<ViewPreference>("auto");
  const [isMobileScreen, setIsMobileScreen] = useState<boolean | null>(null);
  const inspectorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const updateMatch = () => setIsMobileScreen(mql.matches);
    updateMatch();
    mql.addEventListener("change", updateMatch);
    return () => mql.removeEventListener("change", updateMatch);
  }, []);

  const nodeMap = useMemo(() => {
    const map = new Map<string, BrainNode>();
    for (const node of brainNodes) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  const selectedNode =
    nodeMap.get(selectedNodeId) ?? brainNodes[0];

  const connectedNodeIds = useMemo(() => {
    const ids = new Set<string>([selectedNode.id]);
    for (const edge of brainEdges) {
      if (edge.source === selectedNode.id) {
        ids.add(edge.target);
      } else if (edge.target === selectedNode.id) {
        ids.add(edge.source);
      }
    }
    for (const relId of selectedNode.relatedNodeIds) {
      ids.add(relId);
    }
    return ids;
  }, [selectedNode]);

  const effectiveMode: "map" | "list" =
    viewPreference === "auto"
      ? isMobileScreen === true
        ? "list"
        : "map"
      : viewPreference;

  const mapWrapperVisibility =
    viewPreference === "auto"
      ? "hidden md:block"
      : viewPreference === "map"
        ? "block"
        : "hidden";

  const listWrapperVisibility =
    viewPreference === "auto"
      ? "block md:hidden"
      : viewPreference === "list"
        ? "block"
        : "hidden";

  const mapBtnState =
    viewPreference === "auto"
      ? "auto-map"
      : viewPreference === "map"
        ? "active"
        : "inactive";

  const listBtnState =
    viewPreference === "auto"
      ? "auto-list"
      : viewPreference === "list"
        ? "active"
        : "inactive";

  function handleSelectNode(nodeId: string, scrollInspectorOnCompact = false) {
    setSelectedNodeId(nodeId);
    if (
      scrollInspectorOnCompact &&
      typeof window !== "undefined" &&
      window.innerWidth < 1280 &&
      inspectorRef.current
    ) {
      inspectorRef.current.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "nearest",
      });
    }
  }

  return (
    <section
      id="system-map"
      aria-labelledby="system-map-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Section Header + Segmented View Toggle */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-8 pb-6 border-b border-[var(--border-card)]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              02 / INTERACTIVE PERSONAL BRAIN ARCHITECTURE
            </div>
            <h2
              id="system-map-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2"
            >
              Spatial System Map
            </h2>
            <div className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              Select any node to trace how WCAG 2.2 standards, live deployments,
              and technical infrastructure connect to one disability access
              mission.
            </div>
          </div>

          <div
            role="group"
            aria-label="System map display mode"
            className="grid grid-cols-1 min-[480px]:inline-grid min-[480px]:grid-cols-2 border border-[var(--border-interactive)] bg-[var(--surface-elevated)] self-start lg:self-auto w-full sm:w-auto"
          >
            <button
              type="button"
              data-state={mapBtnState}
              onClick={() => setViewPreference("map")}
              aria-pressed={
                isMobileScreen === null && viewPreference === "auto"
                  ? undefined
                  : effectiveMode === "map"
              }
              className="toggle-seg-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Visual Map View
            </button>
            <button
              type="button"
              data-state={listBtnState}
              onClick={() => setViewPreference("list")}
              aria-pressed={
                isMobileScreen === null && viewPreference === "auto"
                  ? undefined
                  : effectiveMode === "list"
              }
              className="toggle-seg-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-xs sm:text-sm border-t min-[480px]:border-t-0 min-[480px]:border-l border-[var(--border-interactive)] transition-colors cursor-pointer"
            >
              Structured List View
            </button>
          </div>
        </div>

        {/* Main 12-column workspace: Map or List (8 cols) + Synchronized Inspector (4 cols) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-8 min-w-0">
            {/* VISUAL MAP VIEW (Desktop default via CSS hidden md:block, scrollable container if manually opened on narrow mobile) */}
            <div className={mapWrapperVisibility}>
              <div className="w-full overflow-x-auto border border-[var(--border-card)] bg-[var(--surface-elevated)]">
                <div className="relative min-w-[820px] h-[700px] blueprint-grid select-none">
                  {/* Cluster Architectural Zone Labels */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2.5 py-0.5 border border-[var(--border-card)]"
                  >
                    Cluster A • Structural Standards
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[23.5%] left-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2 py-0.5 border border-[var(--border-card)]"
                  >
                    Cluster B • Live Shipped Systems
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[23.5%] right-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2 py-0.5 border border-[var(--border-card)]"
                  >
                    Cluster C • Technical Stack
                  </div>

                  {/* Semantic SVG Edge Layer */}
                  <svg
                    viewBox="0 0 1000 620"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {brainEdges.map((edge) => {
                      const source = nodeMap.get(edge.source);
                      const target = nodeMap.get(edge.target);
                      if (!source || !target) return null;

                      const x1 = source.xPercent * 10;
                      const y1 = source.yPercent * 6.2;
                      const x2 = target.xPercent * 10;
                      const y2 = target.yPercent * 6.2;
                      const midX = (x1 + x2) / 2;
                      const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

                      const isDirect =
                        edge.source === selectedNode.id ||
                        edge.target === selectedNode.id;

                      return (
                        <path
                          key={edge.id}
                          d={d}
                          fill="none"
                          stroke={
                            isDirect
                              ? "var(--accent-focus)"
                              : "var(--edge-muted)"
                          }
                          strokeWidth={isDirect ? 2.5 : 1.1}
                          strokeDasharray={isDirect ? undefined : "4 4"}
                          opacity={isDirect ? 1 : 0.32}
                        />
                      );
                    })}
                  </svg>

                  {/* Interactive HTML <button> Nodes in Logical Focus Order */}
                  {brainNodes.map((node) => {
                    const isSelected = node.id === selectedNode.id;
                    const isConnected = connectedNodeIds.has(node.id);
                    const isCore = node.cluster === "core";

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleSelectNode(node.id, false)}
                        aria-pressed={isSelected}
                        style={{
                          left: `${node.xPercent}%`,
                          top: `${node.yPercent}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[52px] min-w-[44px] text-left px-3 py-2 border transition-all cursor-pointer ${
                          isCore ? "w-[244px]" : "w-[208px]"
                        } ${
                          isSelected
                            ? "z-20 bg-[var(--accent-subtle)] border-2 border-[var(--accent-focus)] text-[var(--text-primary)] shadow-sm"
                            : isConnected
                              ? "z-10 bg-[var(--surface-elevated)] border border-[var(--text-primary)] text-[var(--text-primary)]"
                              : "z-10 bg-[var(--bg-surface)] border border-[var(--border-card)] text-[var(--text-secondary)] opacity-75 hover:opacity-100 hover:border-[var(--border-interactive)]"
                        }`}
                      >
                        <span className="flex items-center justify-between gap-1 font-mono text-[0.625rem] uppercase tracking-wider text-[var(--text-secondary)] mb-0.5">
                          <span>{CLUSTER_ACCENT_LABELS[node.cluster]}</span>
                          {isSelected && (
                            <span className="text-[var(--accent-focus)] font-bold">
                              ● ACTIVE
                            </span>
                          )}
                        </span>
                        <span className="block text-xs font-semibold leading-snug text-[var(--text-primary)]">
                          {node.label}
                        </span>
                        <span className="block text-[0.6875rem] leading-snug text-[var(--text-secondary)] mt-0.5 whitespace-normal">
                          {node.shortTag}
                        </span>
                      </button>
                    );
                  })}

                  {/* Blueprint Legend */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-[var(--bg-surface)] border border-[var(--border-card)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block w-5 h-[2.5px] bg-[var(--accent-focus)]" />
                      <span>Direct Active Link</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block w-5 border-t border-dashed border-[var(--text-secondary)]" />
                      <span>Background Link</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* STRUCTURED LIST VIEW (Mobile default via CSS block md:hidden — zero flash, zero pinch-to-zoom) */}
            <div className={listWrapperVisibility}>
              <div className="space-y-4">
                {brainClusters.map((cluster) => {
                  const clusterNodes = brainNodes.filter(
                    (n) => n.cluster === cluster.id
                  );
                  return (
                    <div
                      key={cluster.id}
                      className="border border-[var(--border-card)] bg-[var(--surface-elevated)] p-4 sm:p-5"
                    >
                      <div className="border-b border-[var(--border-card)] pb-2.5 mb-3">
                        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          {cluster.code}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                          {cluster.title}
                        </h3>
                        <div className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                          {cluster.summary}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {clusterNodes.map((node) => {
                          const isSelected = node.id === selectedNode.id;
                          const isConnected = connectedNodeIds.has(node.id);
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => handleSelectNode(node.id, true)}
                              aria-pressed={isSelected}
                              className={`min-h-[48px] w-full text-left p-3 border transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[var(--accent-subtle)] border-2 border-[var(--accent-focus)]"
                                  : isConnected
                                    ? "bg-[var(--bg-surface)] border border-[var(--border-interactive)]"
                                    : "bg-[var(--surface-elevated)] border border-[var(--border-card)] hover:border-[var(--border-interactive)]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-[var(--text-primary)]">
                                  {node.label}
                                </span>
                                {isSelected && (
                                  <span className="font-mono text-[11px] font-bold text-[var(--accent-focus)] shrink-0">
                                    SELECTED
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-[var(--text-secondary)] mt-1">
                                {node.shortTag}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SYNCHRONIZED NODE INSPECTOR PANEL */}
          <aside
            ref={inspectorRef}
            aria-label="Selected node details"
            aria-live="polite"
            className="xl:col-span-4 xl:sticky xl:top-24 border border-[var(--border-card)] bg-[var(--surface-elevated)] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-card)] pb-3 mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-focus)] font-bold">
                NODE INSPECTOR • {CLUSTER_ACCENT_LABELS[selectedNode.cluster]}
              </span>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {selectedNode.relatedNodeIds.length} links
              </span>
            </div>

            <h3 className="text-xl font-bold text-[var(--text-primary)] leading-snug mb-1">
              {selectedNode.label}
            </h3>
            <div className="font-mono text-xs text-[var(--text-secondary)] mb-5">
              {selectedNode.shortTag}
            </div>

            <dl className="space-y-4 text-sm">
              <div className="border-t border-[var(--border-card)] pt-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                  Purpose
                </dt>
                <dd className="text-[var(--text-primary)] leading-relaxed">
                  {selectedNode.purpose}
                </dd>
              </div>

              <div className="border-t border-[var(--border-card)] pt-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                  Barrier Removed
                </dt>
                <dd className="text-[var(--text-primary)] leading-relaxed">
                  {selectedNode.barrierRemoved}
                </dd>
              </div>

              <div className="border-t border-[var(--border-card)] pt-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                  WCAG / Structural Standard
                </dt>
                <dd className="text-[var(--text-primary)] leading-relaxed">
                  {selectedNode.wcagStandard}
                </dd>
              </div>

              <div className="border-t border-[var(--border-card)] pt-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                  Live Proof
                </dt>
                <dd>
                  {selectedNode.liveProofUrl ? (
                    <a
                      href={selectedNode.liveProofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                    >
                      <span>{selectedNode.liveProofLabel}</span>
                      <span aria-hidden="true" className="font-mono">
                        ↗
                      </span>
                    </a>
                  ) : selectedNode.id === "tech-gemini" ? (
                    <a
                      href="#ask-the-brain"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                    >
                      <span>{selectedNode.liveProofLabel}</span>
                      <span aria-hidden="true" className="font-mono">
                        ↓
                      </span>
                    </a>
                  ) : (
                    <span className="inline-block font-mono text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-card)] px-2.5 py-1.5">
                      {selectedNode.liveProofLabel}
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="border-t border-[var(--border-card)] pt-4 mt-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                Related Nodes (Select to Inspect)
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedNode.relatedNodeIds.map((relId) => {
                  const relNode = nodeMap.get(relId);
                  if (!relNode) return null;
                  return (
                    <button
                      key={relId}
                      type="button"
                      onClick={() => handleSelectNode(relId, false)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center px-3 py-1.5 text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] hover:bg-[var(--accent-subtle)] transition-colors cursor-pointer"
                    >
                      {relNode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
