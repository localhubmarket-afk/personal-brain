export type BrainLogMode = "gemini" | "local" | "guardrail";

export interface BrainInteractionInput {
  question: string;
  mode: BrainLogMode;
  blockedFlag: boolean;
  citedIds: readonly string[];
  responseLength: number;
}

const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const PHONE_PATTERN =
  /(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\b\d{3}\b)[\s.-]?\d{3}[\s.-]?\d{4}\b/g;

export function redactQuestionPii(raw: string): string {
  return raw
    .replace(/\s+/g, " ")
    .trim()
    .replace(EMAIL_PATTERN, "[REDACTED_EMAIL]")
    .replace(PHONE_PATTERN, "[REDACTED_PHONE]");
}

export function logBrainInteraction(input: BrainInteractionInput): void {
  const payload = {
    event: "brain_qa_interaction",
    timestamp: new Date().toISOString(),
    question: redactQuestionPii(input.question),
    mode: input.mode,
    blockedFlag: input.blockedFlag,
    citedIds: [...input.citedIds],
    responseLength: input.responseLength,
  };

  process.stdout.write(`${JSON.stringify(payload)}\n`);
}
