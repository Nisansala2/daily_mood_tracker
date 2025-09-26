
"use client"

import { MoodEntry } from '../types';

const moods: { mood: MoodEntry["mood"]; emoji: string; color: string }[] = [
  { mood: "happy", emoji: "😀", color: "bg-yellow-400" },
  { mood: "sad", emoji: "😢", color: "bg-blue-400" },
  { mood: "stressed", emoji: "😫", color: "bg-red-400" },
  { mood: "excited", emoji: "🤩", color: "bg-orange-400" },
  { mood: "relaxed", emoji: "😌", color: "bg-green-400" },
];


export default function MoodSelector({ onSave }: { onSave: (mood: MoodEntry) => void }) {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="flex gap-4 mb-6">
      {moods.map((m) => (
        <button
          key={m.mood}
          className={`${m.color} p-4 rounded-full text-xl`}
          onClick={() => onSave({ date: today, mood: m.mood })}
        >
          {m.emoji}
        </button>
      ))}
    </div>
  );
}