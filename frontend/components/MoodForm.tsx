"use client";

import { useState } from "react";

interface MoodFormProps {
  defaultEmotion?: string;
  defaultDescription?: string;
  onSubmit: (emotion: string, description: string) => void;
}

export default function MoodForm({
  defaultEmotion = "",
  defaultDescription = "",
  onSubmit
}: MoodFormProps) {

  const [emotion, setEmotion] = useState(defaultEmotion);
  const [description, setDescription] = useState(defaultDescription);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(emotion, description);
      }}
      className="p-4 p-md-5"
      style={{
        background: "rgba(255,255,255,0.15)",
        backdropFilter: "blur(10px)",
        borderRadius: "20px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        color: "white"
      }}
    >
      <h2 className="fw-bold mb-4 text-center">✨ Add Your Mood</h2>

      {/* Emotion Dropdown */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Emotion</label>
        <select
          className="form-select"
          style={{
            background: "rgba(255,255,255,0.7)",
            borderRadius: "10px",
          }}
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
          required
        >
          <option value="">Select your emotion…</option>
          <option value="Joy">😊 Joy</option>
          <option value="Sadness">😢 Sadness</option>
          <option value="Anger">😡 Anger</option>
          <option value="Fear">😨 Fear</option>
          <option value="Disgust">🤢 Disgust</option>
        </select>
      </div>

      {/* Description */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Description</label>
        <textarea
          className="form-control"
          rows={4}
          style={{
            background: "rgba(255,255,255,0.7)",
            borderRadius: "10px",
          }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>
      </div>

      <button
        className="btn btn-light w-100 mt-3 fw-bold"
        style={{
          borderRadius: "10px",
          fontSize: "1.1rem",
          padding: "10px 0",
        }}
        type="submit"
      >
        Save Mood 🌈
      </button>
    </form>
  );
}
