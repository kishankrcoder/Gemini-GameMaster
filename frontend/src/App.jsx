
import { useState } from "react";
import Landing from "./components/Landing";
import GameScreen from "./components/GameScreen";
import EndingScreen from "./components/EndingScreen";
import { startAdventure, submitChoice } from "./services/api";

export default function App() {
  const [game, setGame] = useState(null);
  const [playerName, setPlayerName] = useState("Explorer");
  const [genre, setGenre] = useState("Fantasy");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const [stats, setStats] = useState({
    trust: 50,
    danger: 25,
    discovery: 10
  });

  const handleStart = async (selectedGenre, name) => {
    setLoading(true);
    setError("");
    setGenre(selectedGenre);
    setPlayerName(name);
    setHistory([]);

    setStats({
      trust: 50,
      danger: 25,
      discovery: 10
    });

    try {
      const result = await startAdventure(selectedGenre, name);
      setGame(result);
    } catch (err) {
      setError("Unable to start adventure. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChoice = async (choice) => {
    if (loading || !game) return;

    const previousChapter = game.chapter;

    setHistory(prev => [
      ...prev,
      { chapter: previousChapter, choice }
    ]);

    setStats(prev => ({
      trust: Math.min(100, prev.trust + 5),
      danger: Math.min(100, prev.danger + 8),
      discovery: Math.min(100, prev.discovery + 12)
    }));

    setLoading(true);
    setError("");

    try {
      const result = await submitChoice(game.session_id, choice);

      setGame(prev => ({
        ...prev,
        ...result,
        session_id: prev.session_id,
        isMock: result.isMock ?? prev.isMock
      }));
    } catch (err) {
      setError("The next chapter could not load. Please try again.");
      setHistory(prev => prev.slice(0, -1));
      setStats(prev => ({
        trust: Math.max(0, prev.trust - 5),
        danger: Math.max(0, prev.danger - 8),
        discovery: Math.max(0, prev.discovery - 12)
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = () => {
    setGame(null);
    setHistory([]);
    setError("");
  };

  if (loading && !game) {
    return (
      <div className="launch-loading">
        <div className="loading-orb"><span>✦</span></div>
        <h2>Creating your universe...</h2>
        <p>Gemini is preparing your adventure.</p>
      </div>
    );
  }

  if (game?.status === "ended") {
    return (
      <EndingScreen
        game={game}
        playerName={playerName}
        genre={genre}
        history={history}
        stats={stats}
        onRestart={handleRestart}
      />
    );
  }

  if (game) {
    return (
      <>
        <GameScreen
          game={game}
          playerName={playerName}
          genre={genre}
          stats={stats}
          history={history}
          loading={loading}
          onChoice={handleChoice}
          onRestart={handleRestart}
        />

        {error && (
          <div className="error-toast">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <Landing onStart={handleStart} />
      {error && <div className="error-toast">{error}</div>}
    </>
  );
}
