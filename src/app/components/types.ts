export type MoodEntry = {
  date: string; // YYYY-MM-DD
  mood: "happy" | "sad" | "stressed" | "excited" | "relaxed";
  note?: string;
}
