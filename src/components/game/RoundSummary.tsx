import { motion } from "framer-motion";
import type { GameState, GameAction } from "@/types/game";
import { useTranslation } from "react-i18next";

interface Props {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export default function RoundSummary({ state, dispatch }: Props) {
  const sorted = [...state.players]
    .map((p, i) => ({ ...p, idx: i }))
    .sort((a, b) => b.score - a.score);
  const { t } = useTranslation(undefined, { lng: state.language });

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg text-center space-y-8"
      >
        <div className="flex flex-col items-center">
          <h2 className="font-display text-4xl text-gold text-shadow-glow">
            {t(($) => $["round_complete"], { n: state.currentRound })}
          </h2>
        </div>

        <div className="space-y-3">
          {sorted.map((p, rank) => (
            <motion.div
              key={p.idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: rank * 0.15 }}
              className={`rounded-lg p-4 border-2 bg-card flex items-center justify-between player-${p.idx + 1}-border`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl font-display text-muted-foreground">
                  #{rank + 1}
                </span>
                <span
                  className={`font-display text-lg player-${p.idx + 1}-color`}
                >
                  {p.name}
                </span>
              </div>
              <span className="text-2xl font-bold text-foreground">
                {p.score}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Dev mode: allow score editing */}
        {state.devMode && (
          <div className="space-y-2">
            {state.players.map((p, i) => (
              <div key={i} className="flex items-center justify-center gap-2">
                <span className={`font-display player-${i + 1}-color text-sm`}>
                  {p.name}:
                </span>
                <input
                  type="number"
                  value={p.score}
                  onChange={(e) =>
                    dispatch({
                      type: "SET_PLAYER_SCORE",
                      playerIndex: i,
                      score: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-24 text-center bg-muted text-foreground rounded border border-border text-lg font-bold"
                />
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => dispatch({ type: "NEXT_ROUND" })}
          className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display text-xl hover:brightness-110 glow-gold transition-all"
        >
          {state.currentRound === 1
            ? t(($) => $["start_round_n"], { n: 2 })
            : t(($) => $["proceed_to_final"])}
        </button>
      </motion.div>
    </div>
  );
}
