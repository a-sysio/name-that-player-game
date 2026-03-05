import { useEffect, useMemo, useState } from "react";
import { HomeScreen } from "./ui/screens/HomeScreen";
import type { GameState } from "./game/types";
import { loadGameState, saveGameState } from "./game/storage";

type Screen = "home" | "game";

function createNewGame(): GameState {
  return {
    version: 1,
    savedAt: Date.now(),
    settings: {
      language: "en",
      answerSeconds: 30,
      counterSeconds: 60,
      roundsTotal: 11,
      cardsPerPlayer: {
        time: 1,
        feint: 1,
        change: 1,
      },
    },
    players: [],
    rounds: [],            // pusta lista rund na start
    currentRoundIndex: 0,  // zaczynamy od zerowej rundy
    finished: false,       // gra przecież dopiero się zaczęła
  };
}

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [gameState, setGameState] = useState<GameState | null>(null);

  const saved = useMemo(() => loadGameState(), []);
  const hasSave = !!saved;

  function handleContinue() {
    const loadGame = loadGameState();
    if (!loadGame) return;
      setGameState(loadGame);
      setScreen("game");
  }

  function handleNewGame() {
    const newGame = createNewGame();
    setGameState(newGame);
    setScreen("game");
  }

  useEffect(() => {
    if (gameState) {
      saveGameState(gameState);
    }
  }, [gameState]);
  
  if (screen === "home") {
    return (
      <HomeScreen
        hasSave={hasSave}
        onContinue={handleContinue}
        onNewGame={handleNewGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto max-w-2xl">
        <button onClick={() => setScreen("home")} className="mb-6 rounded-xl bg-slate-800 px-4 py-2 hover:bg-slate-700">
          Back
        </button>

        <div className="rounded-2xl bg-slate-900/60 p-6">
          <h2 className="text-2xl font-bold">Game Placeholder</h2>
          <pre className="mt-4 text-sm text-slate-300">
            {JSON.stringify(gameState, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}

export default App;
