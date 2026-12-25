"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { identityData } from "@/data/brainData";

export type HeaderRouteContext = "home" | "map" | "press-en" | "press-fr";

interface HeaderBarProps {
  activeRoute?: HeaderRouteContext;
}

const SPACING_STORAGE_KEY = "pb-expanded-spacing";
const CONTRAST_STORAGE_KEY = "pb-high-contrast";
const PREFS_CHANGE_EVENT = "pb-prefs-change";

let memorySpacingFallback = false;
let memoryContrastFallback: "auto" | "high" | "standard" = "auto";

function subscribePrefs(onStoreChange: () => void): () => void {
  window.addEventListener(PREFS_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  const contrastMql = window.matchMedia("(prefers-contrast: more)");
  contrastMql.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener(PREFS_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
    contrastMql.removeEventListener("change", onStoreChange);
  };
}

function getSpacingSnapshot(): boolean {
  try {
    const raw = window.localStorage.getItem(SPACING_STORAGE_KEY);
    if (raw !== null) {
      return raw === "true";
    }
  } catch {
    // Fall back to in-memory toggle state if storage is unavailable
  }
  return memorySpacingFallback;
}

function getContrastSnapshot(): boolean {
  try {
    const raw = window.localStorage.getItem(CONTRAST_STORAGE_KEY);
    if (raw === "high" || raw === "true") {
      return true;
    }
    if (raw === "standard" || raw === "false") {
      return false;
    }
  } catch {
    if (memoryContrastFallback !== "auto") {
      return memoryContrastFallback === "high";
    }
  }
  if (memoryContrastFallback !== "auto") {
    return memoryContrastFallback === "high";
  }
  return window.matchMedia("(prefers-contrast: more)").matches;
}

function getServerFalseSnapshot(): boolean {
  return false;
}

interface NavItem {
  label: string;
  href: string;
  routeMatch?: "map" | "press";
  isRouteLink: boolean;
}

export function HeaderBar({ activeRoute = "home" }: HeaderBarProps) {
  const isFrench = activeRoute === "press-fr";

  const expandedSpacing = useSyncExternalStore(
    subscribePrefs,
    getSpacingSnapshot,
    getServerFalseSnapshot
  );
  const highContrast = useSyncExternalStore(
    subscribePrefs,
    getContrastSnapshot,
    getServerFalseSnapshot
  );

  useEffect(() => {
    if (expandedSpacing) {
      document.documentElement.dataset.spacing = "expanded";
    } else {
      delete document.documentElement.dataset.spacing;
    }
  }, [expandedSpacing]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.dataset.contrast = "high";
    } else {
      document.documentElement.dataset.contrast = "standard";
    }
  }, [highContrast]);

  function toggleExpandedSpacing() {
    const next = !expandedSpacing;
    memorySpacingFallback = next;
    try {
      window.localStorage.setItem(SPACING_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(PREFS_CHANGE_EVENT));
  }

  function toggleHighContrast() {
    const next = !highContrast;
    const modeValue = next ? "high" : "standard";
    memoryContrastFallback = modeValue;
    try {
      window.localStorage.setItem(CONTRAST_STORAGE_KEY, modeValue);
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(PREFS_CHANGE_EVENT));
  }

  const anchorPrefix = activeRoute === "home" ? "" : "/";
  const navItems: readonly NavItem[] = isFrench
    ? [
        { label: "Mission", href: "/#mission", isRouteLink: false },
        { label: "Systèmes", href: "/#systems", isRouteLink: false },
        { label: "Origine", href: "/#why-i-build", isRouteLink: false },
        { label: "Index IA", href: "/#ask-the-brain", isRouteLink: false },
        {
          label: "Carte système",
          href: "/map",
          routeMatch: "map",
          isRouteLink: true,
        },
        {
          label: "Dossier de presse",
          href: "/fr/presse",
          routeMatch: "press",
          isRouteLink: true,
        },
      ]
    : [
        {
          label: "Mission",
          href: `${anchorPrefix}#mission`,
          isRouteLink: false,
        },
        {
          label: "Systems",
          href: `${anchorPrefix}#systems`,
          isRouteLink: false,
        },
        {
          label: "Why I Build",
          href: `${anchorPrefix}#why-i-build`,
          isRouteLink: false,
        },
        {
          label: "Ask the Brain",
          href: `${anchorPrefix}#ask-the-brain`,
          isRouteLink: false,
        },
        {
          label: "System Map",
          href: "/map",
          routeMatch: "map",
          isRouteLink: true,
        },
        {
          label: "Press Kit",
          href: "/press",
          routeMatch: "press",
          isRouteLink: true,
        },
      ];

  const isOnPressPage =
    activeRoute === "press-en" || activeRoute === "press-fr";
  const isOnMapPage = activeRoute === "map";

  return (
    <header className="relative md:sticky md:top-0 z-30 w-full bg-[var(--bg-surface)] border-b border-[var(--border-card)]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col gap-3 xl:flex-row xl:flex-wrap xl:items-center xl:justify-between">
          {/* Brand & mobile primary CTA row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] min-w-[44px] flex-col justify-center pr-2"
            >
              <span className="text-base font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {identityData.displayName}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] leading-tight">
                {isFrench
                  ? "Architecte systèmes d'accessibilité"
                  : identityData.subtitleShort}
              </span>
            </Link>

            <a
              href={identityData.links.mailto}
              className="xl:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-sm font-semibold bg-[var(--accent-focus)] text-[#FFFFFF] border border-[var(--accent-focus)] hover:opacity-90 transition-opacity"
            >
              Contact
            </a>
          </div>

          {/* Always-visible primary navigation (never hidden behind hover or hamburger) */}
          <nav
            aria-label={isFrench ? "Navigation principale" : "Primary"}
            className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-1"
          >
            {navItems.map((item) => {
              const isCurrent =
                (item.routeMatch === "press" && isOnPressPage) ||
                (item.routeMatch === "map" && isOnMapPage);
              const activeHighlight = isCurrent
                ? "bg-[var(--accent-subtle)] border-[var(--accent-focus)] font-semibold"
                : "border-[var(--border-card)] sm:border-transparent hover:border-[var(--border-interactive)] hover:bg-[var(--surface-muted)]";

              if (item.isRouteLink) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-center text-sm font-medium text-[var(--text-primary)] border transition-colors ${activeHighlight}`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-center text-sm font-medium text-[var(--text-primary)] border border-[var(--border-card)] sm:border-transparent hover:border-[var(--border-interactive)] hover:bg-[var(--surface-muted)] transition-colors"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* First-Party Native CSS Accessibility Control Bar & Desktop Contact CTA */}
          <div
            role="group"
            aria-label={
              isFrench
                ? "Préférences natives CSS d'espacement et contraste"
                : "First-party CSS spacing and contrast preferences"
            }
            aria-describedby="first-party-css-disclosure"
            className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center"
          >
            <button
              type="button"
              onClick={toggleExpandedSpacing}
              aria-pressed={expandedSpacing}
              title={identityData.firstPartyPreferenceNote}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                expandedSpacing
                  ? "bg-[var(--accent-subtle)] text-[var(--text-primary)] border-[var(--accent-focus)] font-semibold"
                  : "bg-[var(--surface-elevated)] text-[var(--text-primary)] border-[var(--border-interactive)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="text-xs px-1.5 py-0.5 border border-current leading-none"
              >
                ↔
              </span>
              <span>
                {isFrench ? "Espacement élargi" : "Expanded Spacing"}
              </span>
              <span className="sr-only">
                {expandedSpacing ? "(Active)" : "(Inactive)"}
              </span>
              <span
                aria-hidden="true"
                className="text-[0.6875rem] font-semibold uppercase"
              >
                {expandedSpacing ? "ON" : "OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              title={identityData.firstPartyPreferenceNote}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                highContrast
                  ? "bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)] font-semibold"
                  : "bg-[var(--surface-elevated)] text-[var(--text-primary)] border-[var(--border-interactive)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-3 w-3 rounded-full border border-current bg-current shrink-0"
              />
              <span>{isFrench ? "Contraste élevé" : "High Contrast"}</span>
              <span className="sr-only">
                {highContrast ? "(Active)" : "(Inactive)"}
              </span>
              <span
                aria-hidden="true"
                className="text-[0.6875rem] font-semibold uppercase"
              >
                {highContrast ? "ON" : "OFF"}
              </span>
            </button>

            <a
              href={identityData.links.mailto}
              className="hidden xl:inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-sm font-semibold bg-[var(--accent-focus)] text-[#FFFFFF] border border-[var(--accent-focus)] hover:opacity-90 transition-opacity"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Colophon Metadata: First-Party Native CSS Preference Disclosure (EN 301 549 v4.1.1 Clause 9.7 & W3C COGA Objective 8) */}
        <div
          id="first-party-css-disclosure"
          className="mt-2 pt-2 border-t border-[var(--border-card)] font-mono text-[0.6875rem] text-[var(--text-secondary)] leading-snug"
        >
          {isFrench
            ? "Source Serif 4 + typographie Lexend permanente et préférences natives CSS de première partie (espacement WCAG 1.4.12 et contraste élevé) respectant prefers-reduced-motion et prefers-contrast (EN 301 549 v4.1.1 clause 9.7 et W3C COGA objectif 8) — aucune surcouche JavaScript tierce."
            : identityData.firstPartyPreferenceNote}
        </div>
      </div>
    </header>
  );
}
