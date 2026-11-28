import { HistoryEntry } from "./types";

const STORAGE_KEY = "saathi_history";
const MAX_ENTRIES = 200;

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry): entry is HistoryEntry => !!entry && typeof entry === "object" && typeof entry.id === "string" && typeof entry.timestamp === "number" && typeof entry.content === "string" && !!(entry as HistoryEntry).emotions && typeof (entry as HistoryEntry).summary === "string").slice(0, MAX_ENTRIES);
  } catch { return []; }
}

export function saveHistory(entries: HistoryEntry[]): boolean {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES))); return true; }
  catch { return false; }
}
