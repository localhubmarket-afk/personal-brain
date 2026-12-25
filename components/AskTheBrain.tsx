"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  BRAIN_UI_SCOPE_NOTICE,
  promptChips,
  type CitedSource,
} from "@/data/brainData";

interface BrainApiResponse {
  answer: string;
  mode: "gemini" | "local" | "guardrail";
  blocked?: boolean;
  citations?: readonly CitedSource[];
  model?: string;
  error?: string;
}

const MAX_QUESTION_LENGTH = 300;

export function AskTheBrain() {
  const [question, setQuestion] = useState("");
  const [submittedQuestion, setSubmittedQuestion] = useState<string | null>(
    null
  );
  const [answer, setAnswer] = useState<string | null>(null);
  const [mode, setMode] = useState<"gemini" | "local" | "guardrail" | null>(
    null
  );
  const [blocked, setBlocked] = useState(false);
  const [citations, setCitations] = useState<readonly CitedSource[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function submitQuery(rawQuery: string) {
    const trimmed = rawQuery.trim().slice(0, MAX_QUESTION_LENGTH);
    if (!trimmed || isLoading) return;

    setIsLoading(true);
    setErrorMessage(null);
    setSubmittedQuestion(trimmed);

    try {
      const response = await fetch("/api/brain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: trimmed }),
      });

      const payload = (await response.json()) as BrainApiResponse;

      if (!response.ok) {
        setErrorMessage(
          payload.error ??
            "Unable to process question right now. Please try again shortly."
        );
        return;
      }

      setAnswer(payload.answer);
      setMode(payload.mode);
      setBlocked(Boolean(payload.blocked));
      setCitations(payload.citations ?? []);
    } catch {
      setErrorMessage(
        "Network request failed. Please check your connection or use the direct links below."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitQuery(question);
  }

  function handleChipClick(chipQuestion: string) {
    setQuestion(chipQuestion);
    void submitQuery(chipQuestion);
  }

  return (
    <section
      id="ask-the-brain"
      aria-labelledby="ask-brain-heading"
      className="scroll-mt-24 border-b border-[var(--border-card)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl">
          <div className="mb-6 pb-5 border-b border-[var(--border-card)]">
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] mb-2">
              Static-Passage Portfolio Index
            </div>
            <h2
              id="ask-brain-heading"
              className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-2"
            >
              Ask the Brain
            </h2>
            <p className="text-[1.125rem] text-[var(--text-secondary)] leading-[1.6] max-w-[65ch]">
              Retrieves verified portfolio passages with inline source
              citations. Pricing quotes, compliance warranties, and scheduling
              commitments are deterministically refused.
            </p>
          </div>

          {/* 3 Pre-Written Investor / Journalist Prompt Chips */}
          <div className="mb-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
              Suggested Prompts
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {promptChips.map((chip, idx) => (
                <button
                  key={chip.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleChipClick(chip.question)}
                  className="flex min-h-[44px] w-full items-center gap-3 text-left px-4 py-3 text-sm sm:text-base font-medium bg-[var(--surface-sand)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] hover:bg-[var(--accent-subtle)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="text-xs font-bold text-[var(--accent-focus)] shrink-0"
                  >
                    Q{idx + 1}
                  </span>
                  <span>{chip.question}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Question Form + Non-Binding Liability Scope Notice */}
          <form onSubmit={handleFormSubmit} className="mb-6">
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <label
                htmlFor="brain-question-input"
                className="text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                Query static portfolio records (systems, governance, or
                2026–2027 regulations)
              </label>
              <span
                aria-live="off"
                className="text-xs font-medium text-[var(--text-secondary)]"
              >
                {question.length}/{MAX_QUESTION_LENGTH}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="brain-question-input"
                type="text"
                value={question}
                maxLength={MAX_QUESTION_LENGTH}
                aria-describedby="brain-scope-notice"
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="e.g., How does WestPacific LOCAL ART separate non-profit governance?"
                className="min-h-[44px] flex-1 px-3.5 py-2.5 text-base bg-[var(--surface-elevated)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 border border-[var(--border-interactive)]"
              />
              <button
                type="submit"
                disabled={isLoading || question.trim().length === 0}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-6 py-2.5 text-sm sm:text-base font-semibold bg-[var(--accent-focus)] text-[#FFFFFF] border border-[var(--accent-focus)] hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
              >
                {isLoading ? "Retrieving..." : "Ask Brain"}
              </button>
            </div>

            {/* Visible Non-Binding Scope Notice (Moffatt v. Air Canada mitigation) */}
            <div
              id="brain-scope-notice"
              className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--border-interactive)] pl-3"
            >
              {BRAIN_UI_SCOPE_NOTICE}
            </div>
          </form>

          {/* Accessible Live Response Panel */}
          <div
            aria-live="polite"
            aria-busy={isLoading}
            className="border border-[var(--border-card)] bg-[var(--surface-sand)] p-5 sm:p-6"
          >
            {isLoading ? (
              <div className="text-sm sm:text-base text-[var(--text-secondary)]">
                Retrieving static portfolio passages...
              </div>
            ) : errorMessage ? (
              <div
                role="alert"
                className="text-sm sm:text-base font-medium text-[var(--text-primary)]"
              >
                {errorMessage}
              </div>
            ) : answer ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-card)]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {blocked
                      ? "Scope Boundary Refusal"
                      : "Passage-Grounded Output"}
                  </span>
                  {mode === "guardrail" ? (
                    <span className="text-xs font-medium px-2.5 py-1 bg-[var(--bg-surface)] border border-[var(--border-interactive)] text-[var(--text-primary)]">
                      Deterministic Scope Guardrail — Non-Binding Index
                    </span>
                  ) : mode === "local" ? (
                    <span className="text-xs font-medium px-2.5 py-1 bg-[var(--bg-surface)] border border-[var(--border-interactive)] text-[var(--text-primary)]">
                      Local Knowledge Mode — Add GEMINI_API_KEY for live AI synthesis
                    </span>
                  ) : (
                    <span className="text-xs font-medium px-2.5 py-1 bg-[var(--accent-subtle)] border border-[var(--accent-focus)] text-[var(--text-primary)]">
                      Live Gemini Synthesis • Static Passage Citations
                    </span>
                  )}
                </div>

                {submittedQuestion && (
                  <div className="text-xs sm:text-sm text-[var(--text-secondary)] mb-2">
                    Query: &ldquo;{submittedQuestion}&rdquo;
                  </div>
                )}

                <p className="text-[1.125rem] text-[var(--text-primary)] leading-[1.6]">
                  {answer}
                </p>

                {citations.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[var(--border-card)]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                      Verified Source Passages (Jump to Section)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {citations.map((cite) =>
                        cite.sectionHref.startsWith("/press") ||
                        cite.sectionHref.startsWith("/map") ? (
                          <Link
                            key={cite.id}
                            href={cite.sectionHref}
                            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                          >
                            <span className="font-bold text-[var(--accent-focus)]">
                              [ID: {cite.id}]
                            </span>
                            <span>{cite.sectionLabel}</span>
                          </Link>
                        ) : (
                          <a
                            key={cite.id}
                            href={cite.sectionHref.replace(/^\//, "")}
                            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] transition-colors"
                          >
                            <span className="font-bold text-[var(--accent-focus)]">
                              [ID: {cite.id}]
                            </span>
                            <span>{cite.sectionLabel}</span>
                          </a>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-base text-[var(--text-secondary)]">
                Select one of the three prompts above or enter a question (up to
                300 characters) to query static portfolio records with inline
                source citations.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
