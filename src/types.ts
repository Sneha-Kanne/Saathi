export interface AnalysisResult {
  emotion: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  stressLevel: number; // 0-10
  isolationScore: number; // 0-10
  summary: string;
  recommendations: string[];
  languageDetected: string;
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  content: string;
  analysis: AnalysisResult;
}

export type MoodData = {
  date: string;
  stress: number;
  isolation: number;
  mood: string;
};
