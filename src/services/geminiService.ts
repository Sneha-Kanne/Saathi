import { GoogleGenAI } from "@google/genai";
import { ANALYSIS_SCHEMA } from "../lib/types";
import type { AnalysisData } from "../lib/types";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY?.trim();

export async function analyzeMood(text: string): Promise<AnalysisData> {
  if (!GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following user text: "${text}"`,
    config: {
      systemInstruction: "You are a psychological analyst fluent in English, Hindi, and Telugu. You understand code-mixed languages (like Hinglish). Analyze the user's text and return ONLY a strict JSON object.",
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA
    }
  });

  if (!response.text) {
    throw new Error("Empty response from AI");
  }

  try {
    return JSON.parse(response.text) as AnalysisData;
  } catch {
    throw new Error("AI returned invalid JSON");
  }
}
