
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, ArrowLeft, RotateCcw, BookOpen,
  Clock, WandSparkles, ChevronRight
} from "lucide-react";
import PlayerStatus from "./PlayerStatus";

export default function GameScreen({
  game,
  playerName,
  genre,
  stats,
  history,
  loading,
  onChoice,
  onRestart
}) {
  return (
    <main className="game-layout">
      <header className="game-navbar">
        <div className="brand">
          <div className="brand-icon"><Sparkles size={21} /></div>
          <span>GEMINI <b>GAMEMASTER</b></span>
        </div>

        <div className="game-nav-right">
          <span className="genre-badge">{genre}</span>
          {game.isMock && <span className="mock-badge">DEMO MODE</span>}
          <button className="restart-btn" onClick={onRestart}>
            <RotateCcw size={15} /> Restart
          </button>
        </div>
      </header>

      <div className="game-container">
        <section className="story-column">
          <div className="story-meta">
            <span><BookOpen size={14} /> CHAPTER {game.chapter}</span>
            <span><Clock size={14} /> YOUR ADVENTURE</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={game.chapter}
              className="story-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
            >
              <div className="story-decoration">
                <WandSparkles size={22} />
              </div>

              <p className="story-overline">THE STORY CONTINUES</p>

              <h1>{game.chapter_title || `Chapter ${game.chapter}`}</h1>

              <div className="story-divider">
                <span />
                ✦
                <span />
              </div>

              <p className="story-text">{game.scene}</p>
            </motion.article>
          </AnimatePresence>

          <section className="choices-section">
            <div className="choices-heading">
              <span>WHAT WILL YOU DO NEXT?</span>
              <small>CHOOSE YOUR PATH</small>
            </div>

            {loading ? (
              <div className="generating-card">
                <div className="loading-orb">
                  <Sparkles size={27} />
                </div>
                <strong>Gemini is weaving your story...</strong>
                <p>Your next chapter is taking shape.</p>
                <div className="loading-bar"><span /></div>
              </div>
            ) : (
              <div className="choice-list">
                {game.choices?.map((choice, index) => (
                  <motion.button
                    key={`${game.chapter}-${index}`}
                    className="choice-button"
                    onClick={() => onChoice(choice)}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="choice-number">0{index + 1}</span>
                    <span>{choice}</span>
                    <ChevronRight size={19} />
                  </motion.button>
                ))}
              </div>
            )}
          </section>

          {history.length > 0 && (
            <section className="history-section">
              <div className="history-heading">
                <BookOpen size={16} />
                YOUR PREVIOUS DECISIONS
              </div>

              {history.map((item, index) => (
                <div className="history-item" key={index}>
                  <span>CHAPTER {item.chapter}</span>
                  <p>{item.choice}</p>
                </div>
              ))}
            </section>
          )}
        </section>

        <PlayerStatus
          playerName={playerName}
          chapter={game.chapter}
          stats={stats}
        />
      </div>

      <footer className="game-footer">
        <span>POWERED BY GEMINI AI</span>
        <span>YOUR CHOICES SHAPE YOUR DESTINY</span>
      </footer>
    </main>
  );
}
