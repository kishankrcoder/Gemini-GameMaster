import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Sword, Orbit, Eye, ArrowRight } from "lucide-react";

const genres = [
  { name: "Fantasy", icon: Sword, desc: "Magic, kingdoms & ancient secrets", color: "#A78BFA" },
  { name: "Sci-Fi", icon: Orbit, desc: "Galaxies, AI & unknown worlds", color: "#60A5FA" },
  { name: "Mystery", icon: Eye, desc: "Dark secrets & impossible clues", color: "#F0ABFC" },
];

export default function Landing({ onStart }) {
  const [genre, setGenre] = useState("Fantasy");
  const [playerName, setPlayerName] = useState("Explorer");

  return (
    <main className="landing">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" />

      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon"><Sparkles size={22} /></div>
          <span>GEMINI <b>GAMEMASTER</b></span>
        </div>
        <div className="nav-label">AN AI-POWERED ADVENTURE</div>
      </nav>

      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <div className="eyebrow">
            <span className="live-dot" />
            YOUR NEXT WORLD AWAITS
          </div>

          <h1>
            YOUR STORY.<br />
            <span>YOUR RULES.</span><br />
            <i>INFINITE WORLDS.</i>
          </h1>

          <p className="hero-description">
            Step into a universe where every decision matters.
            Shape your destiny, challenge the unknown, and let
            Gemini create an adventure that is uniquely yours.
          </p>

          <div className="setup-panel">
            <label className="field-label">WHAT SHOULD WE CALL YOU?</label>
            <input
              className="player-input"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name..."
              maxLength={24}
            />

            <label className="field-label genre-label">CHOOSE YOUR UNIVERSE</label>
            <div className="genre-grid">
              {genres.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => setGenre(item.name)}
                    className={`genre-card ${genre === item.name ? "selected" : ""}`}
                    style={{ "--genre-color": item.color }}
                  >
                    <Icon size={23} />
                    <strong>{item.name}</strong>
                    <small>{item.desc}</small>
                    {genre === item.name && <span className="selected-dot" />}
                  </button>
                );
              })}
            </div>

            <button
              className="start-button"
              onClick={() => onStart(genre, playerName.trim() || "Explorer")}
            >
              <Sparkles size={19} />
              START YOUR ADVENTURE
              <ArrowRight size={19} />
            </button>
            <p className="setup-note">NO TWO ADVENTURES ARE EVER THE SAME</p>
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />
          <div className="portal">
            <div className="portal-core">
              <Sparkles size={72} strokeWidth={1} />
            </div>
          </div>
          <div className="floating-tag tag-top">✦ GEMINI POWERED</div>
          <div className="floating-tag tag-bottom">∞ ENDLESS POSSIBILITIES</div>
        </motion.div>
      </section>

      <footer className="footer">
        <span>POWERED BY GEMINI AI</span>
        <span>CRAFTED FOR THE CURIOUS</span>
        <span>© 2026 GEMINI GAMEMASTER</span>
      </footer>
    </main>
  );
}

