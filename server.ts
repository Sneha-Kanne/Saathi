import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { ANALYSIS_SCHEMA, type AnalysisData } from "./src/lib/types";

const app = express();
const port = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";
const here = path.dirname(fileURLToPath(import.meta.url));
const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

app.disable("x-powered-by");
app.use(express.json({ limit: "12kb" }));

const requestCounts = new Map<string, { count: number; resetAt: number }>();
app.post("/api/analyze", async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const bucket = requestCounts.get(ip);
  if (!bucket || bucket.resetAt <= now) requestCounts.set(ip, { count: 1, resetAt: now + 60_000 });
  else if (bucket.count >= 12) return res.status(429).json({ error: "Please wait a moment before requesting another analysis." });
  else bucket.count += 1;

  const text = req.body?.text;
  if (typeof text !== "string" || !text.trim() || text.length > 4000) {
    return res.status(400).json({ error: "Please enter text between 1 and 4,000 characters." });
  }
  if (!ai) return res.status(503).json({ error: "Mood analysis is not configured. Add GEMINI_API_KEY to the server environment." });

  try {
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
    const emotionValues = [parsed.emotions?.happiness, parsed.emotions?.sadness, parsed.emotions?.anger, parsed.emotions?.fear];
    const valid = emotionValues.every(value => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 10)
      && Array.isArray(parsed.psychological_signals)
      && parsed.psychological_signals.every(value => typeof value === "string")
      && ["low", "medium", "high"].includes(parsed.risk_level)
      && typeof parsed.summary === "string";
    if (!valid) return res.status(502).json({ error: "The analysis service returned an invalid result. Please try again." });
    return res.json(parsed);
  } catch (error) {
    console.error("Mood analysis failed:", error);
    return res.status(502).json({ error: "Analysis is temporarily unavailable. Please try again later." });
  }
});

if (isProduction) {
  app.use(express.static(path.join(here, "dist"), { index: false }));
  app.get("*", (_req, res) => res.sendFile(path.join(here, "dist", "index.html")));
} else {
  const vite = await createViteServer({ server: { middlewareMode: true }, appType: "custom" });
  app.use(vite.middlewares);
  app.get("*", async (req, res, next) => {
    try {
      const html = await readFile(path.join(here, "index.html"), "utf8");
      res.status(200).set({ "Content-Type": "text/html" }).end(await vite.transformIndexHtml(req.originalUrl, html));
    } catch (error) {
      next(error);
    }
  });
}

app.listen(port, "0.0.0.0", () => {
  console.log(`Saathi server listening on port ${port}`);
});
