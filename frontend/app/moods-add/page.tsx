"use client";

import { useState } from "react";

export default function MoodsAddPage() {
  const [emotion, setEmotion] = useState("");
  const [description, setDescription] = useState("");

  const emojiMap: any = {
    Joy: "😊",
    Sadness: "😢",
    Anger: "😡",
    Fear: "😨",
    Disgust: "🤢",
  };

  return (
    <div className="d-flex justify-content-center">
      <div className="card p-4 mood-card" style={{ maxWidth: "500px", width: "100%" }}>
        <h1 className="text-center fw-bold mb-4">Add New Mood</h1>

        <div className="mb-3">
          <label className="form-label fw-semibold">Emotion</label>
          <select
            className="form-select"
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            required
          >
            <option value="">Choose your mood...</option>
            <option value="Joy">😊 Joy</option>
            <option value="Sadness">😢 Sadness</option>
            <option value="Anger">😡 Anger</option>
            <option value="Fear">😨 Fear</option>
            <option value="Disgust">🤢 Disgust</option>
          </select>
        </div>

    
        <div className="mb-3">
          <label className="form-label fw-semibold">Description</label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="Write something about this mood..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

     
        {emotion && (
          <div className="text-center mb-3" style={{ fontSize: "40px" }}>
            {emojiMap[emotion]}
          </div>
        )}

        <button className="btn btn-primary w-100">Save Mood</button>
      </div>
    </div>
  );
}
