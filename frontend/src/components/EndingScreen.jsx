
import { motion } from "framer-motion";
import { Trophy, Sparkles, RotateCcw, Share2, Crown } from "lucide-react";

export default function EndingScreen({
  game,
  playerName,
  genre,
  history,
  stats,
  onRestart
}) {
  const shareAdventure = async () => {
    const summary =
      `I completed a ${genre} adventure in Gemini GameMaster!\n` +
      `My ending: ${game.ending_title || "The Final Chapter"}\n` +
      `Chapters completed: ${game.chapter}\n` +
      `My journey was shaped by ${history.length} decisions.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Gemini GameMaster Adventure",
          text: summary
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          await navigator.clipboard.writeText(summary);
          alert("Adventure summary copied!");
        }
      }
    } else {
      await navigator.clipboard.writeText(summary);
      alert("Adventure summary copied!");
    }
  };

  return (
    <main className="ending-screen">
      <div className="ambient ambient-one" />
      <div className="ending-content">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1 }}
          className="trophy-icon"
        >
          <Trophy size={45} />
        </motion.div>

        <motion.p
          className="ending-overline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          ✦ YOUR JOURNEY HAS REACHED ITS END ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          THE END.
          <br />
          <span>YOUR LEGEND BEGINS.</span>
        </motion.h1>

        <div className="ending-card">
          <div className="ending-title">
            <Crown size={20} />
            <h2>{game.ending_title || game.chapter_title || "The Final Chapter"}</h2>
          </div>

          <p>{game.scene}</p>

          <div className="ending-stats">
            <div><strong>{game.chapter}</strong><span>CHAPTERS</span></div>
            <div><strong>{history.length}</strong><span>DECISIONS</span></div>
            <div><strong>{stats.discovery}</strong><span>DISCOVERY</span></div>
          </div>

          <p className="ending-player">
            An adventure by <strong>{playerName}</strong> · {genre}
          </p>
        </div>

        <div className="ending-actions">
          <button className="start-button" onClick={onRestart}>
            <RotateCcw size={18} /> PLAY AGAIN
          </button>

          <button className="share-button" onClick={shareAdventure}>
            <Share2 size={18} /> SHARE ADVENTURE
          </button>
        </div>
      </div>
    </main>
  );
}
