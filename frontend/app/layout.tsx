// app/layout.tsx
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Daily Mood Tracker",
  description: "Aplikasi untuk mencatat mood harian",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        
        {/* NAVBAR */}
        <nav className="navbar navbar-expand-lg navbar-dark mb-4"
              style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}>
          <div className="container">
            <Link href="/" className="navbar-brand fw-bold">
              MoodTracker 🌈
            </Link>

            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navMenu">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link href="/moods" className="nav-link">My Moods</Link>
                </li>
                <li className="nav-item">
                  <Link href="/moods-add" className="nav-link">Add Mood</Link>
                </li>
                <li className="nav-item">
                  <Link href="/explore" className="nav-link">Explore</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main className="main-container">
          <div className="container">
            {children}
          </div>
        </main>

      </body>
    </html>
  );
}
