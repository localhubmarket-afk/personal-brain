"use client";

import { useState, type FormEvent } from "react";
import { promptChips } from "@/data/brainData";

interface BrainApiResponse {
  answer: string;
  mode: "gemini" | "local";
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
  const [mode, setMode] = useState<"gemini" | "local" | null>(null);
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
      className="scroll-mt-24 border-b border-[var(--border-card)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl">
          <div className="mb-6 pb-5 border-b border-[var(--border-card)]">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              04 / GROUNDED PORTFOLIO Q&amp;A
            </div>
            <h2
              id="ask-brain-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2"
            >
              Ask the Brain
            </h2>
            <div className="text-sm sm:text-base text-[var(--text-secondary)]">
              Strictly grounded in verified portfolio architecture. Unrecorded
              personal or career details are refused rather than guessed.
            </div>
          </div>

          {/* 3 Pre-Written Investor / Journalist Prompt Chips */}
          <div className="mb-6">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
              Suggested Prompts
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {promptChips.map((chip, idx) => (
                <button
                  key={chip.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleChipClick(chip.question)}
                  className="flex min-h-[44px] w-full items-center gap-3 text-left px-4 py-3 text-sm font-medium bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border-interactive)] hover:border-[var(--accent-focus)] hover:bg-[var(--accent-subtle)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs font-bold text-[var(--accent-focus)] shrink-0"
                  >
                    Q{idx + 1}
                  </span>
                  <span>{chip.question}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Question Form */}
          <form onSubmit={handleFormSubmit} className="mb-6">
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <label
                htmlFor="brain-question-input"
                className="text-sm font-semibold text-[var(--text-primary)]"
              >
                Ask a question about the systems, WCAG 2.2 strategy, or stack
              </label>
              <span
                aria-live="off"
                className="font-mono text-xs text-[var(--text-secondary)]"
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
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="e.g., How does Local Market Hub apply WCAG 2.2 Level AA?"
                className="min-h-[44px] flex-1 px-3.5 py-2.5 text-base bg-[var(--surface-elevated)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 border border-[var(--border-interactive)]"
              />
              <button
                type="submit"
                disabled={isLoading || question.trim().length === 0}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-6 py-2.5 text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-surface)] border border-[var(--text-primary)] hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
              >
                {isLoading ? "Synthesizing..." : "Ask Brain"}
              </button>
            </div>
          </form>

          {/* Accessible Live Response Panel */}
          <div
            aria-live="polite"
            aria-busy={isLoading}
            className="border border-[var(--border-card)] bg-[var(--surface-elevated)] p-5 sm:p-6"
          >
            {isLoading ? (
              <div className="font-mono text-sm text-[var(--text-secondary)]">
                Querying grounded knowledge graph...
              </div>
            ) : errorMessage ? (
              <div
                role="alert"
                className="text-sm font-medium text-[var(--text-primary)]"
              >
                {errorMessage}
              </div>
            ) : answer ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-card)]">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                    Grounded Response
                  </span>
                  {mode === "local" ? (
                    <span className="font-mono text-xs px-2.5 py-1 bg-[var(--bg-surface)] border border-[var(--border-interactive)] text-[var(--text-primary)]">
                      Local Knowledge Mode — Add GEMINI_API_KEY for live AI synthesis
                    </span>
                  ) : (
                    <span className="font-mono text-xs px-2.5 py-1 bg-[var(--accent-subtle)] border border-[var(--accent-focus)] text-[var(--text-primary)]">
                      Live Gemini Synthesis • Strict SVO Grounding
                    </span>
                  )}
                </div>

                {submittedQuestion && (
                  <div className="font-mono text-xs text-[var(--text-secondary)] mb-2">
                    Prompt: &ldquo;{submittedQuestion}&rdquo;
                  </div>
                )}

                <div className="text-base text-[var(--text-primary)] leading-relaxed">
                  {answer}
                </div>
              </div>
            ) : (
              <div className="text-sm text-[var(--text-secondary)]">
                Select one of the three prompts above or enter a question (up to
                300 characters) to inspect the verified portfolio knowledge
                layer.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
