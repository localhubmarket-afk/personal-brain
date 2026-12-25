import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import {
  answerFromLocalBrain,
  extractCitedIdsFromText,
  getCitationsByIds,
  HARD_BLOCK_MESSAGE,
  isHardBlockedQuery,
  isUnrecordedTopicQuery,
  REFUSAL_MESSAGE,
  retrieveRelevantPassages,
  type StaticBrainPassage,
} from "@/data/brainData";
import { logBrainInteraction } from "@/lib/brainLogger";

const MAX_QUESTION_CHARS = 300;
const MAX_OUTPUT_TOKENS = 350;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;

interface RateBucket {
  timestamps: number[];
}

const ipRateStore = new Map<string, RateBucket>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "anonymous-client";
}

function isRateLimited(clientKey: string, now: number): boolean {
  if (ipRateStore.size > 500) {
    for (const [key, bucket] of ipRateStore.entries()) {
      const recent = bucket.timestamps.filter(
        (ts) => now - ts < RATE_LIMIT_WINDOW_MS
      );
      if (recent.length === 0) {
        ipRateStore.delete(key);
      } else {
        bucket.timestamps = recent;
      }
    }
  }

  const existing = ipRateStore.get(clientKey);
  const recentTimestamps = existing
    ? existing.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
    : [];

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRateStore.set(clientKey, { timestamps: recentTimestamps });
    return true;
  }

  recentTimestamps.push(now);
  ipRateStore.set(clientKey, { timestamps: recentTimestamps });
  return false;
}

function isValidQuestionPayload(
  payload: unknown
): payload is { question: string } {
  if (typeof payload !== "object" || payload === null) {
    return false;
  }
  if (!("question" in payload)) {
    return false;
  }
  const candidate = (payload as Record<string, unknown>).question;
  return typeof candidate === "string";
}

function buildPassageGroundedPrompt(
  passages: readonly StaticBrainPassage[]
): string {
  const formattedPassages = passages
    .map(
      (p) =>
        `[ID: ${p.id}] (${p.title} — ${p.sectionHref})\n${p.content}`
    )
    .join("\n\n");

  return `You are the static-passage portfolio index for François Forestier (Principal Accessibility Systems Architect & Commercial Operator).

STRICT LIABILITY & EDITORIAL RULES (Moffatt v. Air Canada compliance):
1. Answer ONLY using facts explicitly stated in the RETRIEVED STATIC PASSAGES below. Never invent metrics, employers, schools, phone numbers, co-founder names, or external claims.
2. NEVER claim third-party accreditation or formal seals under WCAG or VPAT; state "engineered to WCAG 2.2 Level AA" where relevant.
3. NEVER issue pricing quotes, compliance warranties, contract terms, or scheduling/availability commitments. If asked for any of those, respond with this exact sentence only:
"${HARD_BLOCK_MESSAGE}"
4. If the question asks for career history, education, or unrecorded details absent from the passages below, respond with this exact sentence only:
"${REFUSAL_MESSAGE}"
5. Write 2 to 4 short, declarative Subject-Verb-Object (SVO) sentences in plain prose (no markdown headings or bullet lists) and append exact inline source tags such as [ID: LMH-01] for every passage used.

RETRIEVED STATIC PASSAGES:
${formattedPassages}`;
}

export async function POST(request: Request): Promise<Response> {
  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey, Date.now())) {
    return Response.json(
      {
        error:
          "Rate limit reached. Please wait one minute before submitting another question.",
      },
      { status: 429 }
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  if (!isValidQuestionPayload(parsedBody)) {
    return Response.json(
      { error: "Request must include a string 'question' field." },
      { status: 400 }
    );
  }

  const trimmedQuestion = parsedBody.question.trim();
  if (trimmedQuestion.length === 0) {
    return Response.json(
      { error: "Question cannot be empty." },
      { status: 400 }
    );
  }

  if (trimmedQuestion.length > MAX_QUESTION_CHARS) {
    return Response.json(
      {
        error: `Question exceeds the ${MAX_QUESTION_CHARS}-character maximum.`,
      },
      { status: 400 }
    );
  }

  // 1. Deterministic Hard-Block Pre-Check (Moffatt v. Air Canada liability guardrail)
  if (isHardBlockedQuery(trimmedQuestion)) {
    logBrainInteraction({
      question: trimmedQuestion,
      mode: "guardrail",
      blockedFlag: true,
      citedIds: [],
      responseLength: HARD_BLOCK_MESSAGE.length,
    });

    return Response.json({
      answer: HARD_BLOCK_MESSAGE,
      mode: "guardrail" as const,
      blocked: true,
      citations: [],
    });
  }

  // 2. Deterministic Unrecorded Career / Personal Topic Refusal
  if (isUnrecordedTopicQuery(trimmedQuestion)) {
    logBrainInteraction({
      question: trimmedQuestion,
      mode: "guardrail",
      blockedFlag: false,
      citedIds: [],
      responseLength: REFUSAL_MESSAGE.length,
    });

    return Response.json({
      answer: REFUSAL_MESSAGE,
      mode: "guardrail" as const,
      blocked: false,
      citations: [],
    });
  }

  // 3. Static Passage Retrieval from data/brainData.ts
  const retrievedPassages = retrieveRelevantPassages(trimmedQuestion, 4);
  if (retrievedPassages.length === 0) {
    logBrainInteraction({
      question: trimmedQuestion,
      mode: "local",
      blockedFlag: false,
      citedIds: [],
      responseLength: REFUSAL_MESSAGE.length,
    });

    return Response.json({
      answer: REFUSAL_MESSAGE,
      mode: "local" as const,
      blocked: false,
      citations: [],
    });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const localResult = answerFromLocalBrain(trimmedQuestion);
    logBrainInteraction({
      question: trimmedQuestion,
      mode: localResult.blocked ? "guardrail" : "local",
      blockedFlag: localResult.blocked,
      citedIds: localResult.citedIds,
      responseLength: localResult.answer.length,
    });

    return Response.json({
      answer: localResult.answer,
      mode: localResult.blocked ? ("guardrail" as const) : ("local" as const),
      blocked: localResult.blocked,
      citations: localResult.citations,
    });
  }

  const modelId = process.env.GEMINI_MODEL?.trim() || "gemini-4-hydrogen";
  const fallbackIds = retrievedPassages.map((p) => p.id);

  try {
    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: modelId,
      contents: trimmedQuestion,
      config: {
        systemInstruction: buildPassageGroundedPrompt(retrievedPassages),
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        temperature: 0.05,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const rawText = result.text?.trim();
    if (!rawText) {
      const fallback = answerFromLocalBrain(trimmedQuestion);
      logBrainInteraction({
        question: trimmedQuestion,
        mode: "local",
        blockedFlag: fallback.blocked,
        citedIds: fallback.citedIds,
        responseLength: fallback.answer.length,
      });

      return Response.json({
        answer: fallback.answer,
        mode: "local" as const,
        blocked: fallback.blocked,
        citations: fallback.citations,
      });
    }

    const isRefusalOrBlock =
      rawText === HARD_BLOCK_MESSAGE || rawText === REFUSAL_MESSAGE;
    const citedIds = isRefusalOrBlock
      ? []
      : extractCitedIdsFromText(rawText, fallbackIds.slice(0, 2));
    const answerWithCitations =
      !isRefusalOrBlock && !/\[ID:\s*[A-Z]+-\d+\]/i.test(rawText)
        ? `${rawText} ${citedIds.map((id) => `[ID: ${id}]`).join(" ")}`.trim()
        : rawText;

    const citations = getCitationsByIds(citedIds);
    const blockedFlag = rawText === HARD_BLOCK_MESSAGE;

    logBrainInteraction({
      question: trimmedQuestion,
      mode: blockedFlag ? "guardrail" : "gemini",
      blockedFlag,
      citedIds,
      responseLength: answerWithCitations.length,
    });

    return Response.json({
      answer: answerWithCitations,
      mode: blockedFlag ? ("guardrail" as const) : ("gemini" as const),
      blocked: blockedFlag,
      model: modelId,
      citations,
    });
  } catch {
    const fallback = answerFromLocalBrain(trimmedQuestion);
    logBrainInteraction({
      question: trimmedQuestion,
      mode: "local",
      blockedFlag: fallback.blocked,
      citedIds: fallback.citedIds,
      responseLength: fallback.answer.length,
    });

    return Response.json({
      answer: fallback.answer,
      mode: "local" as const,
      blocked: fallback.blocked,
      citations: fallback.citations,
    });
  }
}
