"use client";

import { useState } from "react";
import type { BioVariant } from "@/data/pressData";

interface CopyBioCardProps {
  bio: BioVariant;
  copyLabel: string;
  copiedLabel: string;
}

export function CopyBioCard({
  bio,
  copyLabel,
  copiedLabel,
}: CopyBioCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(bio.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback selection if clipboard permission is restricted
      setCopied(false);
    }
  }

  return (
    <article className="border border-[var(--border-card)] bg-[var(--surface-elevated)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[var(--border-card)]">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {bio.label}
          </h3>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {bio.wordCountLabel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? `${bio.label}: ${copiedLabel}` : ""}
          </span>
        </div>
      </div>

      <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
        {bio.text}
      </p>
    </article>
  );
}
