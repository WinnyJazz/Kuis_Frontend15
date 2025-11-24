"use client";

import Link from "next/link";

interface MoodCardProps {
  id: number;
  emotion: string;
  description: string;
  date: string;
}

export default function MoodCard({ id, emotion, description, date }: MoodCardProps) {
  const colorMap: any = {
    Joy: "mood-joy",
    Sadness: "mood-sadness",
    Anger: "mood-anger",
    Fear: "mood-fear",
    Disgust: "mood-disgust",
  };

  const emojiMap: any = {
    Joy: "😊",
    Sadness: "😢",
    Anger: "😡",
    Fear: "😨",
    Disgust: "🤢",
  };

  return (
    <Link href="/moods-detail" className="text-decoration-none text-dark">
      <div className={`card p-3 mb-3 mood-card ${colorMap[emotion]}`}>
        <h3>
          {emojiMap[emotion]} {emotion}
        </h3>
        <p className="mb-1">{description}</p>
        <small>{date}</small>
      </div>
    </Link>
  );
}
