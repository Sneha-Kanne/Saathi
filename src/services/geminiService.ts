import { AnalysisData } from "../lib/types";

export async function analyzeMood(text: string): Promise<AnalysisData> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(typeof payload?.error === "string" ? payload.error : "Mood analysis is unavailable.");
  }
  return payload as AnalysisData;
}
