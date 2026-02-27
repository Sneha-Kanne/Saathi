import { HistoryEntry } from "./types";

export function generateSeedData(): HistoryEntry[] {
  const now = Date.now();
  const day = 86400000;

  return [
    {
      id: "seed-1",
      timestamp: now - day * 4,
      content: "I feel very thaka hoon today. Everything is just too much.",
      emotions: { happiness: 2, sadness: 7, anger: 3, fear: 4 },
      psychological_signals: ["stress", "exhaustion"],
      risk_level: "medium",
      summary: "User is feeling exhausted and overwhelmed."
    },
    {
      id: "seed-2",
      timestamp: now - day * 3,
      content: "Had a decent day. Kuch khaas nahi hua but I'm okay.",
      emotions: { happiness: 5, sadness: 3, anger: 1, fear: 2 },
      psychological_signals: ["none"],
      risk_level: "low",
      summary: "User feels neutral and stable."
    },
    {
      id: "seed-3",
      timestamp: now - day * 2,
      content: "చాలా సంతోషంగా ఉంది! I finally finished my project.",
      emotions: { happiness: 9, sadness: 1, anger: 0, fear: 1 },
      psychological_signals: ["achievement", "joy"],
      risk_level: "low",
      summary: "User is experiencing high levels of joy and accomplishment."
    },
    {
      id: "seed-4",
      timestamp: now - day * 1,
      content: "I'm so angry at how things are going. Sab kuch galat ho raha hai.",
      emotions: { happiness: 1, sadness: 5, anger: 9, fear: 4 },
      psychological_signals: ["frustration", "anger"],
      risk_level: "medium",
      summary: "User is expressing significant frustration and anger."
    },
    {
      id: "seed-5",
      timestamp: now,
      content: "Feeling a bit lonely tonight. ఒంటరిగా అనిపిస్తుంది.",
      emotions: { happiness: 3, sadness: 6, anger: 1, fear: 5 },
      psychological_signals: ["isolation", "loneliness"],
      risk_level: "low",
      summary: "User is feeling a sense of isolation."
    }
  ];
}
