import type { HistoryEntry } from "./types";

export const HISTORY_KEY = "saathi_history";

/** Safely read history from localStorage, ignoring corrupt or invalid data. */
export function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isHistoryEntry);
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): boolean {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

export function clearHistory(): boolean {
  try {
    localStorage.removeItem(HISTORY_KEY);
    return true;
  } catch {
    return false;
  }
}

function isHistoryEntry(value: unknown): value is HistoryEntry {
  if (!value || typeof value !== "object") return false;
  const e = value as Record<string, unknown>;
  if (typeof e.id !== "string") return false;
  if (typeof e.timestamp !== "number" || Number.isNaN(e.timestamp)) return false;
  if (typeof e.content !== "string") return false;
  if (typeof e.summary !== "string") return false;
  if (e.risk_level !== "low" && e.risk_level !== "medium" && e.risk_level !== "high") return false;
  if (!Array.isArray(e.psychological_signals) || !e.psychological_signals.every((s) => typeof s === "string")) return false;
  const emotions = e.emotions;
  if (!emotions || typeof emotions !== "object") return false;
  const em = emotions as Record<string, unknown>;
  return (
    typeof em.happiness === "number" &&
    typeof em.sadness === "number" &&
    typeof em.anger === "number" &&
    typeof em.fear === "number"
  );
}
