"use client";

import { useEffect, useRef } from "react";
import type { SystemProject } from "@/data/brainData";

interface SystemDetailDrawerProps {
  project: SystemProject | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SystemDetailDrawer({
  project,
  onClose,
}: SystemDetailDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !dialogRef.current.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const titleId = `drawer-title-${project.id}`;
  const descId = `drawer-desc-${project.id}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[var(--bg-surface)] text-[var(--text-primary)] border-l-2 border-[var(--border-interactive)] p-6 sm:p-8 shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-card)] pb-4 mb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-focus)] font-bold mb-1">
              {project.code} • {project.category}
            </div>
            <h2
              id={titleId}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {project.name}
            </h2>
            {project.governanceBadge && (
              <div className="mt-2 inline-block font-mono text-xs font-semibold bg-[var(--accent-subtle)] border border-[var(--accent-focus)] text-[var(--text-primary)] px-2.5 py-1">
                {project.governanceBadge}
              </div>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.name} architecture details`}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 px-3 text-xs sm:text-sm font-mono font-semibold bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:bg-[var(--surface-muted)] cursor-pointer"
          >
            <span>Close (Esc)</span>
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 text-sm sm:text-base">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Role in Unified Mission
            </div>
            <div
              id={descId}
              className="text-[var(--text-primary)] leading-relaxed font-medium"
            >
              {project.roleInMission}
            </div>
          </div>

          <div className="border-t border-[var(--border-card)] pt-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Barrier Removed
            </div>
            <div className="text-[var(--text-primary)] leading-relaxed">
              {project.barrierRemoved}
            </div>
          </div>

          <div className="border-t border-[var(--border-card)] pt-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Architectural Scope
            </div>
            <div className="text-[var(--text-secondary)] leading-relaxed">
              {project.scope}
            </div>
          </div>

          <div className="border-t border-[var(--border-card)] pt-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Verified Implementation Highlights
            </div>
            <ul className="space-y-2.5">
              {project.verifiedHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 bg-[var(--surface-elevated)] border border-[var(--border-card)] p-3 text-sm text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs font-bold text-[var(--accent-focus)] mt-0.5"
                  >
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border-card)] pt-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              WCAG 2.2 &amp; Cognitive Standard
            </div>
            <div className="text-sm text-[var(--text-primary)] leading-relaxed bg-[var(--surface-elevated)] border border-[var(--border-card)] p-3.5">
              {project.wcagStandard}
            </div>
          </div>

          {project.verificationSlot && (
            <div className="border-t border-[var(--border-card)] pt-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent-focus)] font-bold mb-2">
                CI/CD &amp; Cognitive Load Telemetry
              </div>
              <div className="text-sm text-[var(--text-primary)] leading-relaxed bg-[var(--surface-elevated)] border border-[var(--border-card)] p-3.5">
                {project.verificationSlot}
              </div>
            </div>
          )}

          <div className="border-t border-[var(--border-card)] pt-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Architecture Stack
            </div>
            <ul className="flex flex-wrap gap-2">
              {project.architecture.map((tag) => (
                <li
                  key={tag}
                  className="font-mono text-xs px-2.5 py-1.5 bg-[var(--surface-elevated)] border border-[var(--border-card)] text-[var(--text-primary)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border-card)] pt-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Live Verification &amp; Proof
            </div>
            {project.proofLinks.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {project.proofLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 px-4 py-2 text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="font-mono text-xs">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="font-mono text-xs text-[var(--text-secondary)] bg-[var(--surface-elevated)] border border-[var(--border-card)] px-3 py-2.5">
                {project.statusLabel}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
