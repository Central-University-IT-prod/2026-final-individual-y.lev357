import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { GameState, GameAction } from "@/types/game";
import { useTranslation } from "react-i18next";
import { addCoins } from "@/lib/wallet";
import { saveMatch } from "@/lib/statsStorage";
import { buildPostGameCredits } from "@/lib/postGameMeme";
import PostGameCredits from "@/components/game/PostGameCredits";

interface Props {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export default function GameResults({ state, dispatch }: Props) {
  const sorted = [...state.players]
    .map((p, i) => ({ ...p, idx: i }))
    .sort((a, b) => b.score - a.score);
  const winner = sorted[0];
  const { t } = useTranslation(undefined, { lng: state.language });

  const coinsEarned = Math.max(1, Math.floor(winner.score / 100));
  const [awarded, setAwarded] = useState(false);
  const [walletCoins, setWalletCoins] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const credits = buildPostGameCredits(
    state.players,
    state.playerStats,
    state.language,
  );

  useEffect(() => {
    if (!awarded) {
      const w = addCoins(winner.name, coinsEarned);
      setWalletCoins(w.coins);
      saveMatch({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        players: state.players.map((p) => ({ name: p.name, score: p.score })),
        winner: winner.name,
      });
      setAwarded(true);
    }
  }, [awarded, winner.name, coinsEarned, state.players]);

  if (!showResults) {
    return (
      <PostGameCredits
        credits={credits}
        language={state.language}
        onDone={() => setShowResults(true)}
      />
    );
  }

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg text-center space-y-8"
      >
        <div>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="text-6xl block mb-4"
          >
            🏆
          </motion.span>
          <h2 className="font-display text-4xl text-gold text-shadow-glow">
            {t(($) => $["game_over"])}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-xl p-6 border-2 border-primary glow-gold-strong"
        >
          <p className="text-sm text-muted-foreground">
            {t(($) => $["winner"])}
          </p>
          <p
            className={`font-display text-3xl player-${winner.idx + 1}-color mt-1`}
          >
            {winner.name}
          </p>
          <p className="text-4xl font-bold text-gold mt-2">
            {winner.score} {t(($) => $["points"])}
          </p>

          {/* Coins earned */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-4 flex items-center justify-center gap-2 text-lg"
          >
            <span className="text-2xl">🪙</span>
            <span className="font-bold text-gold">
              {t(($) => $["coins_earned"], { n: coinsEarned })}
            </span>
          </motion.div>
          <p className="text-xs text-muted-foreground mt-1">
            Total: {walletCoins} {t(($) => $["coins"])}
          </p>
        </motion.div>

        <div className="space-y-2">
          {sorted.slice(1).map((p, rank) => (
            <div
              key={p.idx}
              className={`rounded-lg p-3 bg-card border player-${p.idx + 1}-border flex items-center justify-between`}
            >
              <span className={`font-display player-${p.idx + 1}-color`}>
                #{rank + 2} {p.name}
              </span>
              <span className="font-bold text-foreground">{p.score}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => dispatch({ type: "NEW_GAME" })}
          className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display text-xl hover:brightness-110 glow-gold transition-all"
        >
          {t(($) => $["new_game"])}
        </button>
      </motion.div>
    </div>
  );
}
