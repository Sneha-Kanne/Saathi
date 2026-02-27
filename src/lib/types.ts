import { Type } from "@google/genai";

export interface AnalysisData {
  emotions: {
    happiness: number;
    sadness: number;
    anger: number;
    fear: number;
  };
  psychological_signals: string[];
  risk_level: "low" | "medium" | "high";
  summary: string;
}

export interface HistoryEntry extends AnalysisData {
  id: string;
  timestamp: number;
  content: string;
}

export const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    emotions: {
      type: Type.OBJECT,
      properties: {
        happiness: { type: Type.NUMBER },
        sadness: { type: Type.NUMBER },
        anger: { type: Type.NUMBER },
        fear: { type: Type.NUMBER }
      },
      required: ["happiness", "sadness", "anger", "fear"]
    },
    psychological_signals: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    risk_level: { type: Type.STRING, enum: ["low", "medium", "high"] },
    summary: { type: Type.STRING }
  },
  required: ["emotions", "psychological_signals", "risk_level", "summary"]
};
