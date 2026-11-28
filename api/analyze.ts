import { GoogleGenAI } from "@google/genai";
import { ANALYSIS_SCHEMA, type AnalysisData } from "../src/lib/types";

type ApiRequest = { method?: string; body?: unknown };
type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
};

const requestCounts = new Map<string, { count: number; resetAt: number }>();

export default async function handler(req: ApiRequest & { headers?: Record<string, string | string[] | undefined> }, res: ApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  const forwarded = req.headers?.["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const bucket = requestCounts.get(ip);
  if (!bucket || bucket.resetAt <= now) requestCounts.set(ip, { count: 1, resetAt: now + 60_000 });
  else if (bucket.count >= 12) return res.status(429).json({ error: "Please wait a moment before requesting another analysis." });
  else bucket.count += 1;

  const text = (req.body as { text?: unknown } | undefined)?.text;
  if (typeof text !== "string" || !text.trim() || text.length > 4000) {
    return res.status(400).json({ error: "Please enter text between 1 and 4,000 characters." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "Mood analysis is not configured. Add GEMINI_API_KEY to the server environment." });

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3-flash-preview",
      contents: text.trim(),
      config: {
        systemInstruction: [
          "You provide a gentle, non-clinical reflection on the emotions expressed in a journal entry.",
          "Do not diagnose, infer a mental disorder, or present a risk level as a clinical assessment.",
          "Scores are rough text-based signals, not measurements of a person's mental health.",
          "If the entry is ambiguous, use moderate/low-confidence neutral scores and say so in the summary.",
          "Return only JSON matching the supplied schema. Keep the summary brief, respectful, and non-judgmental."
        ].join(" "),
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA
      }
    });

    if (!response.text) return res.status(502).json({ error: "The analysis service returned an empty response. Please try again." });
    const parsed = JSON.parse(response.text) as AnalysisData;
    const values = [parsed.emotions?.happiness, parsed.emotions?.sadness, parsed.emotions?.anger, parsed.emotions?.fear];
    const valid = values.every(value => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 10)
      && Array.isArray(parsed.psychological_signals)
      && parsed.psychological_signals.every(value => typeof value === "string")
      && ["low", "medium", "high"].includes(parsed.risk_level)
      && typeof parsed.summary === "string";
    if (!valid) return res.status(502).json({ error: "The analysis service returned an invalid result. Please try again." });
    return res.status(200).json(parsed);
  } catch (error) {
    console.error("Mood analysis failed:", error);
    return res.status(502).json({ error: "Analysis is temporarily unavailable. Please try again later." });
  }
}
