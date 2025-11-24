"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MoodCard from "@/components/MoodCard";

interface Mood {
  id: number;
  emotion: string;
  description: string;
  date: string;
}

export default function MoodsPage() {
  const [moods, setMoods] = useState<Mood[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data dari API
  useEffect(() => {
    const fetchMoods = async () => {
      try {
        const res = await fetch("/api/moods");
        const data = await res.json();
        setMoods(data);
      } catch (error) {
        console.log("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMoods();
  }, []);

  return (
    <div className="container py-4">
      <h1 className="text-white mb-4">Your Mood History</h1>

      <div className="mb-3">
        <Link href="/moods-add" className="btn btn-success">
          + Add Mood
        </Link>
      </div>

      {loading && <p className="text-white">Loading...</p>}

      {!loading && moods.length === 0 && (
        <p className="text-white">Belum ada mood. Tambahkan mood baru!</p>
      )}

      <div className="row">
        {moods.map((item) => (
          <div key={item.id} className="col-md-4">
            <MoodCard
              id={item.id}
              emotion={item.emotion}
              description={item.description}
              date={item.date}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
