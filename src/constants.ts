import { JournalEntry } from "./types";

export const SAMPLE_DATA: JournalEntry[] = [
  {
    id: "1",
    timestamp: Date.now() - 86400000 * 3,
    content: "Today was okay, but I felt a bit lonely in the evening. आज मन थोड़ा उदास था।",
    analysis: {
      emotion: "Melancholy",
      sentiment: "neutral",
      stressLevel: 4,
      isolationScore: 6,
      summary: "The user expresses a mix of okay feelings with a specific period of loneliness in the evening.",
      recommendations: ["Listen to your favorite music", "Call a family member", "Write down three things you're grateful for"],
      languageDetected: "English, Hindi"
    }
  },
  {
    id: "2",
    timestamp: Date.now() - 86400000 * 2,
    content: "I am feeling very stressed about the upcoming exams. చాలా టెన్షన్ గా ఉంది.",
    analysis: {
      emotion: "Anxious",
      sentiment: "negative",
      stressLevel: 8,
      isolationScore: 3,
      summary: "High anxiety levels related to academic pressure and upcoming examinations.",
      recommendations: ["Break your study goals into small tasks", "Try the 4-7-8 breathing technique", "Ensure you get 7 hours of sleep"],
      languageDetected: "English, Telugu"
    }
  },
  {
    id: "3",
    timestamp: Date.now() - 86400000 * 1,
    content: "Had a great day with friends! Feeling much better now.",
    analysis: {
      emotion: "Joyful",
      sentiment: "positive",
      stressLevel: 2,
      isolationScore: 1,
      summary: "Positive social interaction has significantly improved the user's mood and reduced stress.",
      recommendations: ["Keep this positive momentum going", "Plan another social outing soon", "Reflect on what made today special"],
      languageDetected: "English"
    }
  }
];
