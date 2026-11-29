import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import {
  answerFromLocalBrain,
  REFUSAL_MESSAGE,
  serializeBrainKnowledge,
} from "@/data/brainData";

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

const SYSTEM_INSTRUCTION = `You are the grounded architecture assistant for François Forestier's "Personal Brain" systems portfolio.

STRICT RULES:
1. Use ONLY the verified JSON knowledge source below. Never invent metrics, dates, employers, co-founders, schools, phone numbers, or features not explicitly present in the JSON.
2. Write in short, declarative Subject-Verb-Object (SVO) sentences using a detached European professional tone. Keep answers concise (2 to 4 short sentences).
3. Do NOT use markdown headings or bullet walls; return clean plain prose.
4. If the user asks about career history, past employment, retail roles, education, phone numbers, co-founder names, or ANY detail not recorded in the JSON below, respond with this exact sentence and nothing else:
"${REFUSAL_MESSAGE}"

VERIFIED PORTFOLIO KNOWLEDGE JSON:
${serializeBrainKnowledge()}`;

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

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const fallbackAnswer = answerFromLocalBrain(trimmedQuestion);
    return Response.json({
      answer: fallbackAnswer,
      mode: "local" as const,
    });
  }

  const modelId = process.env.GEMINI_MODEL?.trim() || "gemini-4-hydrogen";

  try {
    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: modelId,
      contents: trimmedQuestion,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        temperature: 0.1,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const text = result.text?.trim();
    if (!text) {
      return Response.json({
        answer: answerFromLocalBrain(trimmedQuestion),
        mode: "local" as const,
      });
    }

    return Response.json({
      answer: text,
      mode: "gemini" as const,
      model: modelId,
    });
  } catch {
    return Response.json({
      answer: answerFromLocalBrain(trimmedQuestion),
      mode: "local" as const,
    });
  }
}
