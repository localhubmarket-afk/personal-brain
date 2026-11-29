"use client";

import { useEffect, useSyncExternalStore } from "react";
import { identityData } from "@/data/brainData";

const FONT_STORAGE_KEY = "pb-dyslexic-font";
const CONTRAST_STORAGE_KEY = "pb-high-contrast";
const PREFS_CHANGE_EVENT = "pb-prefs-change";

let memoryFontFallback = false;
let memoryContrastFallback = false;

function subscribePrefs(onStoreChange: () => void): () => void {
  window.addEventListener(PREFS_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(PREFS_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getFontSnapshot(): boolean {
  try {
    const raw = window.localStorage.getItem(FONT_STORAGE_KEY);
    if (raw !== null) {
      return raw === "true";
    }
  } catch {
    // Fall back to in-memory toggle state if storage is unavailable
  }
  return memoryFontFallback;
}

function getContrastSnapshot(): boolean {
  try {
    const raw = window.localStorage.getItem(CONTRAST_STORAGE_KEY);
    if (raw !== null) {
      return raw === "true";
    }
  } catch {
    // Fall back to in-memory toggle state if storage is unavailable
  }
  return memoryContrastFallback;
}

function getServerFalseSnapshot(): boolean {
  return false;
}

const NAV_ITEMS = [
  { label: "Mission", href: "#mission" },
  { label: "System Map", href: "#system-map" },
  { label: "Systems", href: "#systems" },
  { label: "Ask the Brain", href: "#ask-the-brain" },
] as const;

export function HeaderBar() {
  const dyslexicFont = useSyncExternalStore(
    subscribePrefs,
    getFontSnapshot,
    getServerFalseSnapshot
  );
  const highContrast = useSyncExternalStore(
    subscribePrefs,
    getContrastSnapshot,
    getServerFalseSnapshot
  );

  useEffect(() => {
    if (dyslexicFont) {
      document.documentElement.dataset.font = "dyslexic";
    } else {
      delete document.documentElement.dataset.font;
    }
  }, [dyslexicFont]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.dataset.contrast = "high";
    } else {
      delete document.documentElement.dataset.contrast;
    }
  }, [highContrast]);

  function toggleDyslexicFont() {
    const next = !dyslexicFont;
    memoryFontFallback = next;
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(PREFS_CHANGE_EVENT));
  }

  function toggleHighContrast() {
    const next = !highContrast;
    memoryContrastFallback = next;
    try {
      window.localStorage.setItem(CONTRAST_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(PREFS_CHANGE_EVENT));
  }

  return (
    <header className="relative md:sticky md:top-0 z-30 w-full bg-[var(--bg-surface)] border-b border-[var(--border-card)]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          {/* Brand & mobile primary CTA row */}
          <div className="flex items-center justify-between gap-3">
            <a
              href="#mission"
              className="inline-flex min-h-[44px] min-w-[44px] flex-col justify-center pr-2"
            >
              <span className="text-base font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {identityData.displayName}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] leading-tight">
                {identityData.subtitleShort}
              </span>
            </a>

            <a
              href={identityData.links.mailto}
              className="xl:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity"
            >
              Contact
            </a>
          </div>

          {/* Always-visible primary navigation (never hidden behind hover or hamburger) */}
          <nav
            aria-label="Primary"
            className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-card)] sm:border-transparent hover:border-[var(--border-interactive)] hover:bg-[var(--surface-muted)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Accessibility Control Bar & Desktop Contact CTA */}
          <div
            role="group"
            aria-label="Reading and contrast controls"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center"
          >
            <button
              type="button"
              onClick={toggleDyslexicFont}
              aria-pressed={dyslexicFont}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-3 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                dyslexicFont
                  ? "bg-[var(--accent-subtle)] text-[var(--text-primary)] border-[var(--accent-focus)] font-semibold"
                  : "bg-[var(--surface-elevated)] text-[var(--text-primary)] border-[var(--border-interactive)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="font-mono text-xs px-1.5 py-0.5 border border-current leading-none"
              >
                Aa
              </span>
              <span>Dyslexic Font</span>
              <span className="sr-only">
                {dyslexicFont ? "(Active)" : "(Inactive)"}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-[11px] uppercase"
              >
                {dyslexicFont ? "ON" : "OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-3 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                highContrast
                  ? "bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)] font-semibold"
                  : "bg-[var(--surface-elevated)] text-[var(--text-primary)] border-[var(--border-interactive)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-3 w-3 rounded-full border border-current bg-current"
              />
              <span>High Contrast</span>
              <span className="sr-only">
                {highContrast ? "(Active)" : "(Inactive)"}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-[11px] uppercase"
              >
                {highContrast ? "ON" : "OFF"}
              </span>
            </button>

            <a
              href={identityData.links.mailto}
              className="hidden xl:inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-4 text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
