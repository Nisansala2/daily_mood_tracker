"use client"

import { MoodEntry } from '../types';

interface Props {
  moods: MoodEntry[];
}

export default function MoodCalendar({ moods }: Props) {
  const daysInMonth = 30; // Simple example
  const getMoodColor = (date: string) => {
    const entry = moods.find((m) => m.date === date);
    switch(entry?.mood) {
      case "happy": return "bg-yellow-400";
      case "sad": return "bg-blue-400";
      case "stressed": return "bg-red-400";
      case "excited": return "bg-orange-400";
      case "relaxed": return "bg-green-400";
      default: return "bg-gray-200";
    }
  }

  const today = new Date();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();

  const days = Array.from({length: daysInMonth}, (_, i) => {
    const day = i + 1;
    const dateStr = `${year}-${month.toString().padStart(2,'0')}-${day.toString().padStart(2,'0')}`;
    return { day, dateStr };
  });

  return (
    <div className="grid grid-cols-7 gap-2 mb-6">
      {days.map(d => (
        <div key={d.dateStr} className={`${getMoodColor(d.dateStr)} p-4 text-center rounded`}>
          {d.day}
        </div>
      ))}
    </div>
  )
}
